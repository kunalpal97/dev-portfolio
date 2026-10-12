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

    const { data, error } = await resend.emails.send({
      from: "Kunal Pal | Portfolio <onboarding@resend.dev>",
      to: ["kunalpal460@gmail.com"],
      replyTo: email.trim(),
      subject: `New portfolio message from ${name.trim()}`,
      html: `
    <div style="margin:0;padding:32px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
        <div style="padding:28px 24px;background:#0f172a;text-align:center;">
          <p style="margin:0 0 8px;color:#7dd3fc;font-size:12px;font-weight:bold;letter-spacing:2px;">PORTFOLIO CONTACT</p>
          <h1 style="margin:0;color:#ffffff;font-size:24px;">You've received a new message</h1>
          <p style="margin:10px 0 0;color:#cbd5e1;font-size:14px;">Someone reached out through your portfolio.</p>
        </div>

        <div style="padding:28px 24px;">
          <p style="margin:0 0 18px;color:#475569;font-size:14px;">SENDER DETAILS</p>

          <div style="margin-bottom:12px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
            <p style="margin:0 0 5px;color:#64748b;font-size:12px;">NAME</p>
            <p style="margin:0;font-size:15px;font-weight:bold;">${safeName}</p>
          </div>

          <div style="margin-bottom:24px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
            <p style="margin:0 0 5px;color:#64748b;font-size:12px;">EMAIL ADDRESS</p>
            <a href="mailto:${safeEmail}" style="color:#0284c7;font-size:15px;text-decoration:none;overflow-wrap:anywhere;">${safeEmail}</a>
          </div>

          <p style="margin:0 0 12px;color:#475569;font-size:14px;">MESSAGE</p>
          <div style="padding:18px;background:#f0f9ff;border-left:4px solid #0ea5e9;border-radius:4px;font-size:15px;line-height:1.8;overflow-wrap:anywhere;">
            ${safeMessage}
          </div>

          <div style="margin-top:26px;text-align:center;">
            <a href="mailto:${safeEmail}" style="display:inline-block;padding:12px 22px;background:#0284c7;color:#ffffff;text-decoration:none;border-radius:7px;font-size:14px;font-weight:bold;">Reply to ${safeName}</a>
          </div>
        </div>

        <div style="padding:18px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;">
          <p style="margin:0;color:#64748b;font-size:12px;line-height:1.6;">Sent from the contact form on Kunal Pal's portfolio.<br />This is an automated notification.</p>
        </div>
      </div>
    </div>
  `,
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
