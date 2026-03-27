import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const payloadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  organisation: z.string().min(2),
  message: z.string().min(20)
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = payloadSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Please complete all required fields before sending your message."
      },
      { status: 400 }
    );
  }

  const to = process.env.CONTACT_EMAIL_TO ?? "hello@embary.com";
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    return NextResponse.json(
      {
        message:
          "Direct email delivery is not configured yet. Please email hello@embary.com and we will respond there."
      },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass
    }
  });

  await transporter.sendMail({
    to,
    from: process.env.SMTP_FROM ?? user,
    replyTo: parsed.data.email,
    subject: `Embary enquiry from ${parsed.data.name}`,
    text: [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      `Organisation: ${parsed.data.organisation}`,
      "",
      parsed.data.message
    ].join("\n")
  });

  return NextResponse.json({
    message: "Thank you. Your message has been sent and Embary will respond by email."
  });
}
