# AscendCore Infrastructure (`ascendcore.dev`)

Pulumi TypeScript stack for deploying the **Cloud Functions (Gen 2)** contact form handler backed by **Resend** and **GCP Secret Manager**.

## Prerequisites
- [Pulumi CLI](https://www.pulumi.com/docs/install/)
- [Google Cloud SDK (`gcloud`)](https://cloud.google.com/sdk/docs/install) authenticated (`gcloud auth application-default login`)
- Verified `ascendcore.dev` domain + API key in [Resend](https://resend.com)
- Optional (recommended): [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) site key & secret key

## Deploy

```bash
cd infra
npm install

pulumi stack init production
cp Pulumi.production.yaml.example Pulumi.production.yaml
# Edit Pulumi.production.yaml with your gcp:project and resendToEmail

pulumi config set --secret resendApiKey "re_your_resend_api_key"
# Optional (recommended for bot protection):
pulumi config set --secret turnstileSecretKey "0x4_your_turnstile_secret"

pulumi up
```

## Connect to the Frontend

Copy the `contactFunctionUrl` output from `pulumi up` into `.env` at the repository root:

```env
VITE_CONTACT_API_URL="https://ascendcore-contact-form-xxxx.a.run.app"
VITE_TURNSTILE_SITE_KEY="0x4_your_turnstile_site_key"
```

Then rebuild the static bundle into `docs/`:

```bash
bun run build
```
