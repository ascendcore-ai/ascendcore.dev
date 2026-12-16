import http from "@google-cloud/functions-framework";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitizeSingleLine = (value, maxLength) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, maxLength);

const getCorsHeaders = (origin, allowedOrigins) => {
  const matchedOrigin =
    origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0];

  return {
    "Access-Control-Allow-Origin": matchedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
};

const verifyTurnstile = async (token, secretKey, remoteIp, fetchImpl = fetch) => {
  if (!secretKey) return true;
  if (!token || typeof token !== "string") return false;

  const formData = new URLSearchParams();
  formData.set("secret", secretKey);
  formData.set("response", token);
  if (remoteIp) formData.set("remoteip", remoteIp);

  const response = await fetchImpl(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    }
  );

  if (!response.ok) return false;
  const result = await response.json();
  return Boolean(result?.success);
};

export const createContactHandler = ({
  env = process.env,
  fetchImpl = fetch,
} = {}) => {
  const allowedOrigins = (env.ALLOWED_ORIGINS || "https://ascendcore.dev")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  return async (req, res) => {
    const corsHeaders = getCorsHeaders(req.headers?.origin, allowedOrigins);
    Object.entries(corsHeaders).forEach(([key, value]) => {
      res.set(key, value);
    });

    if (req.method === "OPTIONS") {
      return res.status(204).send("");
    }

    if (req.method !== "POST") {
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};

    // Honeypot trap: silently succeed for bots without calling Resend
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return res.status(200).json({ ok: true });
    }

    const name = sanitizeSingleLine(body.name, 120);
    const email = sanitizeSingleLine(body.email, 254);
    const company = sanitizeSingleLine(body.company, 160);
    const message = String(body.message ?? "").trim().slice(0, 2000);

    if (!name || !email || !company || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        ok: false,
        error: "Please provide a valid name, email, and company.",
      });
    }

    const remoteIp = String(req.headers?.["x-forwarded-for"] || "")
      .split(",")[0]
      .trim();

    const turnstileOk = await verifyTurnstile(
      body.turnstileToken,
      env.TURNSTILE_SECRET_KEY,
      remoteIp,
      fetchImpl
    );

    if (!turnstileOk) {
      return res.status(403).json({
        ok: false,
        error: "Bot verification failed. Please try again.",
      });
    }

    if (!env.RESEND_API_KEY || !env.RESEND_TO_EMAIL) {
      console.error("Missing RESEND_API_KEY or RESEND_TO_EMAIL configuration");
      return res.status(500).json({
        ok: false,
        error: "Email service is not configured.",
      });
    }

    const from = env.RESEND_FROM_EMAIL || "AscendCore <noreply@ascendcore.dev>";
    const to = env.RESEND_TO_EMAIL.split(",")
      .map((addr) => addr.trim())
      .filter(Boolean);

    try {
      const resendResponse = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to,
          reply_to: email,
          subject: `Demo Request from ${name} (${company})`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company}`,
            "",
            "Message:",
            message || "(No message provided)",
          ].join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        const errText = await resendResponse.text();
        console.error("Resend API error:", resendResponse.status, errText);
        return res.status(502).json({
          ok: false,
          error: "Failed to send message. Please try again later.",
        });
      }

      return res.status(200).json({ ok: true });
    } catch (error) {
      console.error("Unexpected error sending email:", error);
      return res.status(500).json({
        ok: false,
        error: "Unexpected error. Please try again later.",
      });
    }
  };
};

export const contactForm = createContactHandler();
http.http("contactForm", contactForm);
