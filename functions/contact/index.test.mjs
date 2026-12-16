import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createContactHandler } from "./index.mjs";

const createMockRes = () => {
  const headers = {};
  return {
    statusCode: 200,
    body: undefined,
    headers,
    set(key, val) {
      headers[key] = val;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
    send(payload) {
      this.body = payload;
      return this;
    },
  };
};

describe("contactForm handler", () => {
  const baseEnv = {
    ALLOWED_ORIGINS: "https://ascendcore.dev",
    RESEND_API_KEY: "re_test_123",
    RESEND_TO_EMAIL: "team@ascendcore.dev",
    RESEND_FROM_EMAIL: "AscendCore <noreply@ascendcore.dev>",
  };

  it("handles CORS preflight OPTIONS", async () => {
    const handler = createContactHandler({ env: baseEnv });
    const res = createMockRes();
    await handler(
      { method: "OPTIONS", headers: { origin: "https://ascendcore.dev" } },
      res
    );
    assert.equal(res.statusCode, 204);
    assert.equal(res.headers["Access-Control-Allow-Origin"], "https://ascendcore.dev");
  });

  it("silently accepts honeypot submissions without calling Resend", async () => {
    let called = false;
    const handler = createContactHandler({
      env: baseEnv,
      fetchImpl: async () => {
        called = true;
        return new Response(null, { status: 200 });
      },
    });
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { origin: "https://ascendcore.dev" },
        body: {
          name: "Bot",
          email: "bot@example.com",
          company: "Spam",
          website: "https://spam.example",
        },
      },
      res
    );
    assert.equal(res.statusCode, 200);
    assert.equal(called, false);
  });

  it("rejects invalid email or missing required fields", async () => {
    const handler = createContactHandler({ env: baseEnv });
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: {},
        body: { name: "Jane", email: "not-an-email", company: "Acme" },
      },
      res
    );
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.ok, false);
  });

  it("rejects missing Turnstile token when TURNSTILE_SECRET_KEY is set", async () => {
    const handler = createContactHandler({
      env: { ...baseEnv, TURNSTILE_SECRET_KEY: "secret_turnstile" },
    });
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: {},
        body: { name: "Jane", email: "jane@acme.com", company: "Acme" },
      },
      res
    );
    assert.equal(res.statusCode, 403);
    assert.equal(res.body.ok, false);
  });

  it("sends email via Resend when valid and Turnstile passes", async () => {
    const calls = [];
    const handler = createContactHandler({
      env: { ...baseEnv, TURNSTILE_SECRET_KEY: "secret_turnstile" },
      fetchImpl: async (url, options) => {
        calls.push({ url, options });
        if (url.includes("turnstile")) {
          return new Response(JSON.stringify({ success: true }), { status: 200 });
        }
        return new Response(JSON.stringify({ id: "email_123" }), { status: 200 });
      },
    });
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { origin: "https://ascendcore.dev", "x-forwarded-for": "1.2.3.4" },
        body: {
          name: "Jane\r\nDoe",
          email: "jane@acme.com",
          company: "Acme Corp",
          message: "Interested in Open Layout.",
          turnstileToken: "valid_token",
        },
      },
      res
    );
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.ok, true);
    assert.equal(calls.length, 2);
    const resendPayload = JSON.parse(calls[1].options.body);
    assert.equal(resendPayload.subject, "Demo Request from Jane Doe (Acme Corp)");
    assert.equal(resendPayload.reply_to, "jane@acme.com");
    assert.deepEqual(resendPayload.to, ["team@ascendcore.dev"]);
  });
});
