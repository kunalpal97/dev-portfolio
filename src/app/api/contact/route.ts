import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("name" in body) ||
      !("email" in body) ||
      !("message" in body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid form data" },
        { status: 400 },
      );
    }

    const { name, email, message } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim() ||
      name.length > 100 ||
      email.length > 254 ||
      message.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter valid form details" },
        { status: 400 },
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");

      return NextResponse.json(
        { success: false, message: "Email service is not configured" },
        { status: 500 },
      );
    }

    const escapeHtml = (value: string) =>
      value.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };

        return entities[char];
      });

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\r?\n/g, "<br />");
    const receivedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const { data, error } = await resend.emails.send({
      from: "Kunal Pal | Portfolio <onboarding@resend.dev>",
      to: ["kunalpal460@gmail.com"],
      replyTo: email.trim(),
      subject: `Portfolio Inquiry from ${name.trim()}`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
  </style>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${safeName} (${safeEmail}) sent you a message through your portfolio.
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #e2e8f0;">
              <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#0891b2;">
                Portfolio Contact
              </p>
              <h1 style="margin:0 0 4px;font-size:20px;line-height:1.3;font-weight:700;color:#0f172a;">
                New message from ${safeName}
              </h1>
              <p style="margin:0;font-size:13px;color:#64748b;">
                ${escapeHtml(receivedAt)} IST
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;">
                    <span style="display:block;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;margin-bottom:2px;">From</span>
                    <span style="font-size:15px;font-weight:600;color:#0f172a;">${safeName}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;">
                    <span style="display:block;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;margin-bottom:2px;">Email</span>
                    <a href="mailto:${safeEmail}" style="font-size:14px;font-weight:500;color:#0891b2;text-decoration:none;word-break:break-all;">${safeEmail}</a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#64748b;">
                Message
              </p>
              <div style="padding:16px;background-color:#f8fafc;border-left:3px solid #0891b2;border-radius:6px;font-size:15px;line-height:1.7;color:#1e293b;word-break:break-word;">
                ${safeMessage}
              </div>

              <div style="margin-top:24px;">
                <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Portfolio Inquiry from ${name.trim()}`)}" style="display:inline-block;padding:11px 22px;background-color:#0891b2;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:9999px;">
                  Reply to ${safeName}
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 28px;border-top:1px solid #e2e8f0;background-color:#f8fafc;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#64748b;">
                Sent from Kunal Pal&apos;s portfolio contact form. Reply directly to respond to ${safeName}.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
      text: [
        "NEW PORTFOLIO MESSAGE",
        "",
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        "",
        "Message:",
        message.trim(),
        "",
        "Reply directly to this email to respond to the sender.",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        { success: false, message: "Unable to send your message" },
        { status: 502 },
      );
    }

    console.log("Contact email accepted by Resend:", data?.id);

    return NextResponse.json({
      success: true,
      message: "Your message has been sent",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to process your request" },
      { status: 500 },
    );
  }
}
