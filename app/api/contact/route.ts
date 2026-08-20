import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json(
      { error: "Name, email, and message are required" },
      { status: 400 }
    );
  }

  // Save to database
  const message = await prisma.contactMessage.create({
    data: {
      name: body.name,
      email: body.email,
      subject: body.subject ?? null,
      message: body.message,
    },
  });

  // Send email notification via Resend
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM ?? "PulseFit <onboarding@resend.dev>",
      to: process.env.EMAIL_FROM ?? "admin@pulsefit.com",
      subject: `Contact: ${body.subject ?? "New message"} — ${body.name}`,
      html: `
        <p><strong>From:</strong> ${body.name} (${body.email})</p>
        <p><strong>Subject:</strong> ${body.subject ?? "—"}</p>
        <p><strong>Message:</strong></p>
        <p>${body.message}</p>
      `,
    });
  } catch {
    // Email failure shouldn't block the response
    console.error("Failed to send contact email");
  }

  return NextResponse.json(message, { status: 201 });
}
