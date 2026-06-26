import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, company, projectType, budget, timeline, message } =
      await req.json();

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // change after domain verification
      to: "betana.emil@gmail.com",
      replyTo: email,
      subject: `New message from ${name} — Portfolio Contact`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f9fafb; border-radius: 12px;">
          <h2 style="color: #4f46e5; margin-bottom: 4px;">New Portfolio Inquiry</h2>
          <p style="color: #6b7280; font-size: 14px; margin-top: 0;">Someone filled out your contact form.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />

          <table style="width: 100%; font-size: 14px; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #6b7280; width: 130px;">Name</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${name}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280;">Email</td><td style="padding: 8px 0; font-weight: 600; color: #111827;"><a href="mailto:${email}" style="color: #4f46e5;">${email}</a></td></tr>
            ${company ? `<tr><td style="padding: 8px 0; color: #6b7280;">Company</td><td style="padding: 8px 0; color: #111827;">${company}</td></tr>` : ""}
            ${projectType ? `<tr><td style="padding: 8px 0; color: #6b7280;">Project Type</td><td style="padding: 8px 0; color: #111827;">${projectType}</td></tr>` : ""}
            ${budget ? `<tr><td style="padding: 8px 0; color: #6b7280;">Budget</td><td style="padding: 8px 0; color: #111827;">${budget}</td></tr>` : ""}
            ${timeline ? `<tr><td style="padding: 8px 0; color: #6b7280;">Timeline</td><td style="padding: 8px 0; color: #111827;">${timeline}</td></tr>` : ""}
          </table>

          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="font-size: 13px; color: #6b7280; margin-bottom: 6px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Project Details</p>
          <p style="font-size: 14px; color: #111827; white-space: pre-wrap; background: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">${message}</p>

          <p style="font-size: 12px; color: #9ca3af; margin-top: 24px;">Sent from your portfolio at Emil.dev — reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
