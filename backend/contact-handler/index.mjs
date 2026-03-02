import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({});

const { TURNSTILE_SECRET_KEY, TO_EMAIL, FROM_EMAIL } = process.env;

function response(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function handler(event) {
  // Parse body
  let body;
  try {
    body = JSON.parse(event.body ?? "{}");
  } catch {
    return response(400, { message: "Invalid request body." });
  }

  const { name, email, phone = "", message, turnstileToken } = body;

  // Server-side field validation
  if (!name?.trim()) return response(400, { message: "Name is required." });
  if (!email?.trim() || !EMAIL_RE.test(email)) return response(400, { message: "A valid email address is required." });
  if (!message?.trim()) return response(400, { message: "Message is required." });
  if (!turnstileToken) return response(400, { message: "CAPTCHA token missing." });

  // Verify Turnstile token
  let turnstileOk = false;
  try {
    const formData = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: turnstileToken,
    });
    const tsRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body: formData }
    );
    const tsData = await tsRes.json();
    turnstileOk = tsData.success === true;
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return response(502, { message: "CAPTCHA verification failed. Please try again." });
  }

  if (!turnstileOk) {
    return response(400, { message: "CAPTCHA verification failed. Please refresh and try again." });
  }

  // Send email via SES
  const phoneLine = phone.trim() ? `Phone: ${phone.trim()}` : null;
  const emailBody = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    phoneLine,
    "",
    message.trim(),
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await ses.send(
      new SendEmailCommand({
        Destination: { ToAddresses: [TO_EMAIL] },
        Source: FROM_EMAIL,
        ReplyToAddresses: [email.trim()],
        Message: {
          Subject: { Data: `Contact Form: ${name.trim()}` },
          Body: { Text: { Data: emailBody } },
        },
      })
    );
  } catch (err) {
    console.error("SES send error:", err);
    return response(502, { message: "Failed to send your message. Please try again later." });
  }

  return response(200, { message: "Message sent successfully." });
}
