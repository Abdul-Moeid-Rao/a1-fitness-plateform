import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "USER",
        input: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url }) => {
      await resend.emails.send({
        from: process.env.EMAIL_FROM ?? "PulseFit <onboarding@resend.dev>",
        to: user.email,
        subject: "Reset your password — Fitness",
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:auto">
            <h2>Reset your password</h2>
            <p>Hi ${user.name ?? "there"},</p>
            <p>Click the button below to set a new password. This link expires in 1 hour.</p>
            <a href="${url}" style="display:inline-block;background:#C6FF00;color:#111827;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:700">Reset Password</a>
            <p style="color:#666;font-size:13px;margin-top:24px">If you didn't request this, you can safely ignore this email.</p>
          </div>
        `,
      });
    },
  },
  session: { expiresIn: 60 * 60 * 24 * 7 }, // 7 days
});

export type Session = typeof auth.$Infer.Session;
