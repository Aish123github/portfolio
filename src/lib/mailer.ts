import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/portfolio";

interface ContactEmailPayload {
  name: string;
  message: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactNotification({
  name,
  message,
}: ContactEmailPayload): Promise<{ sent: boolean; skipped?: boolean }> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const notifyTo = process.env.CONTACT_NOTIFY_TO || SITE_CONFIG.email;
  const fromAddress = process.env.SMTP_FROM || user;

  // Email notification is optional: skip cleanly when SMTP is not configured
  if (!host || !user || !pass || !fromAddress) {
    return { sent: false, skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  const safeName = escapeHtml(name);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  await transporter.sendMail({
    from: `"Portfolio Contact" <${fromAddress}>`,
    to: notifyTo,
    subject: `New portfolio message from ${name}`,
    text: `New message from ${name}:\n\n${message}`,
    html: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #17171D;">
        <h2 style="margin-bottom: 8px;">New Portfolio Message</h2>
        <p><strong>From:</strong> ${safeName}</p>
        <p><strong>Message:</strong></p>
        <div style="padding: 12px 16px; background: #f4f3f8; border-left: 3px solid #7c6ba8; border-radius: 6px;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  return { sent: true };
}
