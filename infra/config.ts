import * as pulumi from "@pulumi/pulumi";

const EXPECTED_PULUMI_PROJECT = "ascendcore-dev-infra";
const DEFAULT_EXPECTED_GCP_PROJECT = "ascendcore-517914";

if (pulumi.getProject() !== EXPECTED_PULUMI_PROJECT) {
  throw new Error(
    `Refusing to run: expected Pulumi project "${EXPECTED_PULUMI_PROJECT}", got "${pulumi.getProject()}".`
  );
}

const gcpConfig = new pulumi.Config("gcp");
const appConfig = new pulumi.Config();

export const project = gcpConfig.require("project");
const expectedGcpProject =
  appConfig.get("expectedGcpProject") ?? DEFAULT_EXPECTED_GCP_PROJECT;

if (project !== expectedGcpProject) {
  throw new Error(
    `Refusing to deploy to GCP project "${project}". Expected "${expectedGcpProject}". ` +
      `Update "gcp:project" (or "expectedGcpProject" if intentional) before running Pulumi.`
  );
}

export const region = gcpConfig.get("region") ?? "us-central1";

export const allowedOrigins =
  appConfig.get("allowedOrigins") ?? "https://ascendcore.dev";
export const resendFromEmail =
  appConfig.get("resendFromEmail") ?? "AscendCore <noreply@ascendcore.dev>";
export const resendToEmail = appConfig.require("resendToEmail");
export const maxInstances = appConfig.getNumber("maxInstances") ?? 2;

export const resendApiKey = appConfig.requireSecret("resendApiKey");
export const turnstileSecretKey = appConfig.getSecret("turnstileSecretKey");
