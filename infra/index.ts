import * as path from "path";
import * as pulumi from "@pulumi/pulumi";
import * as gcp from "@pulumi/gcp";
import {
  project,
  region,
  allowedOrigins,
  resendFromEmail,
  resendToEmail,
  maxInstances,
  resendApiKey,
  turnstileSecretKey,
} from "./config";

const requiredApis = [
  "cloudfunctions.googleapis.com",
  "run.googleapis.com",
  "cloudbuild.googleapis.com",
  "secretmanager.googleapis.com",
  "artifactregistry.googleapis.com",
];

const enabledServices = requiredApis.map(
  (service) =>
    new gcp.projects.Service(`api-${service.split(".")[0]}`, {
      project,
      service,
      disableOnDestroy: false,
    })
);

// Dedicated least-privilege Service Account for the contact form function
const functionServiceAccount = new gcp.serviceaccount.Account(
  "contact-fn-sa",
  {
    project,
    accountId: "ascendcore-contact-fn",
    displayName: "AscendCore Contact Form Cloud Function SA",
  },
  { dependsOn: enabledServices }
);

// Secret Manager: Resend API Key
const resendSecret = new gcp.secretmanager.Secret(
  "resend-api-key",
  {
    project,
    secretId: "ascendcore-resend-api-key",
    replication: { auto: {} },
  },
  { dependsOn: enabledServices }
);

const resendSecretVersion = new gcp.secretmanager.SecretVersion("resend-api-key-v1", {
  secret: resendSecret.id,
  secretData: resendApiKey,
});

new gcp.secretmanager.SecretIamMember("resend-secret-accessor", {
  project,
  secretId: resendSecret.secretId,
  role: "roles/secretmanager.secretAccessor",
  member: pulumi.interpolate`serviceAccount:${functionServiceAccount.email}`,
});

// Optional Secret Manager: Cloudflare Turnstile Secret Key
const secretEnvironmentVariables: gcp.types.input.cloudfunctionsv2.FunctionServiceConfigSecretEnvironmentVariable[] =
  [
    {
      key: "RESEND_API_KEY",
      projectId: project,
      secret: resendSecret.secretId,
      version: "latest",
    },
  ];

const secretDeps: pulumi.Resource[] = [resendSecretVersion];

if (turnstileSecretKey) {
  const turnstileSecret = new gcp.secretmanager.Secret(
    "turnstile-secret-key",
    {
      project,
      secretId: "ascendcore-turnstile-secret-key",
      replication: { auto: {} },
    },
    { dependsOn: enabledServices }
  );

  const turnstileSecretVersion = new gcp.secretmanager.SecretVersion(
    "turnstile-secret-key-v1",
    {
      secret: turnstileSecret.id,
      secretData: turnstileSecretKey,
    }
  );

  new gcp.secretmanager.SecretIamMember("turnstile-secret-accessor", {
    project,
    secretId: turnstileSecret.secretId,
    role: "roles/secretmanager.secretAccessor",
    member: pulumi.interpolate`serviceAccount:${functionServiceAccount.email}`,
  });

  secretEnvironmentVariables.push({
    key: "TURNSTILE_SECRET_KEY",
    projectId: project,
    secret: turnstileSecret.secretId,
    version: "latest",
  });
  secretDeps.push(turnstileSecretVersion);
}

// GCS bucket for Cloud Function source archive
const sourceBucket = new gcp.storage.Bucket(
  "contact-fn-source-bucket",
  {
    project,
    name: `${project}-ascendcore-contact-fn-src`,
    location: region,
    uniformBucketLevelAccess: true,
    forceDestroy: true,
  },
  { dependsOn: enabledServices }
);

const sourceArchive = new gcp.storage.BucketObject("contact-fn-source-zip", {
  bucket: sourceBucket.name,
  source: new pulumi.asset.FileArchive(
    path.resolve(__dirname, "../functions/contact")
  ),
});

// Cloud Functions (Gen 2) HTTP endpoint
const contactFunction = new gcp.cloudfunctionsv2.Function(
  "contact-form-fn",
  {
    project,
    location: region,
    name: "ascendcore-contact-form",
    description: "Secure Resend contact form handler for ascendcore.dev",
    buildConfig: {
      runtime: "nodejs22",
      entryPoint: "contactForm",
      source: {
        storageSource: {
          bucket: sourceBucket.name,
          object: sourceArchive.name,
        },
      },
    },
    serviceConfig: {
      availableMemory: "256Mi",
      timeoutSeconds: 15,
      maxInstanceCount: maxInstances,
      minInstanceCount: 0,
      ingressSettings: "ALLOW_ALL",
      allTrafficOnLatestRevision: true,
      serviceAccountEmail: functionServiceAccount.email,
      environmentVariables: {
        ALLOWED_ORIGINS: allowedOrigins,
        RESEND_FROM_EMAIL: resendFromEmail,
        RESEND_TO_EMAIL: resendToEmail,
      },
      secretEnvironmentVariables,
    },
  },
  { dependsOn: [...enabledServices, ...secretDeps] }
);

// Allow public HTTPS invocation (protected by Turnstile + honeypot + CORS + maxInstances)
new gcp.cloudrunv2.ServiceIamMember("contact-fn-invoker", {
  project,
  location: region,
  name: contactFunction.name,
  role: "roles/run.invoker",
  member: "allUsers",
});

export const contactFunctionUrl = contactFunction.url;
export const serviceAccountEmail = functionServiceAccount.email;
