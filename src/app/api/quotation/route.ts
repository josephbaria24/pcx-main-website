import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  getSystemLabels,
  quotationRequestSchema,
} from "@/lib/quotation";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM;
  const to = process.env.QUOTATION_TO_EMAIL ?? "pcx@petrosphere.com.ph";

  if (!host || !user || !pass || !from) {
    return null;
  }

  return { host, user, pass, from, to };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = quotationRequestSchema.safeParse(body);

    if (!parsed.success) {
      const message =
        parsed.error.issues[0]?.message ?? "Invalid form submission.";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    if (parsed.data.website) {
      return NextResponse.json({ success: true });
    }

    const smtp = getSmtpConfig();
    if (!smtp) {
      console.error("Quotation API: SMTP environment variables are not set.");
      return NextResponse.json(
        { error: "Email service is not configured. Please try again later." },
        { status: 503 }
      );
    }

    const { email, contactNumber, systems, tellUsMore } = parsed.data;
    const systemLabels = getSystemLabels(systems);
    const submittedAt = new Date().toLocaleString("en-PH", {
      timeZone: "Asia/Manila",
    });

    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: Number(process.env.SMTP_PORT ?? "587"),
      secure: false,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    const text = [
      "New quotation request — PetroCoreX website",
      "",
      `Email: ${email}`,
      `Contact number: ${contactNumber ?? "Not provided"}`,
      "",
      "Desired systems:",
      ...systemLabels.map((label) => `• ${label}`),
      "",
      "Tell us more:",
      tellUsMore ?? "Not provided",
      "",
      `Submitted: ${submittedAt}`,
    ].join("\n");

    const html = `
      <h2>New quotation request</h2>
      <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
      <p><strong>Contact number:</strong> ${contactNumber ?? "Not provided"}</p>
      <p><strong>Desired systems:</strong></p>
      <ul>${systemLabels.map((label) => `<li>${label}</li>`).join("")}</ul>
      <p><strong>Tell us more:</strong></p>
      <p>${tellUsMore ? escapeHtml(tellUsMore).replace(/\n/g, "<br>") : "Not provided"}</p>
      <p><strong>Submitted:</strong> ${submittedAt}</p>
    `;

    await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      replyTo: email,
      subject: `PetroCoreX quotation request — ${email}`,
      text,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quotation email failed:", error);
    return NextResponse.json(
      { error: "Failed to send your request. Please try again shortly." },
      { status: 500 }
    );
  }
}
