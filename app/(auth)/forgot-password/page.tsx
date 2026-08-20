"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Dumbbell, Loader2, CheckCircle } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });

    if (error) {
      setError(error.message ?? "Something went wrong");
    } else {
      setSent(true);
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1f2937] p-8">
        <div className="mb-6 flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-[#C6FF00]" />
          <h1 className="text-2xl font-bold">Reset Password</h1>
        </div>

        {sent ? (
          <div className="text-center">
            <CheckCircle className="mx-auto mb-4 h-12 w-12 text-[#C6FF00]" />
            <p className="text-gray-300">
              If an account exists for <strong>{email}</strong>, we&apos;ve sent
              a password reset link. Check your inbox.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-block text-sm text-[#C6FF00] hover:underline"
            >
              Back to login
            </Link>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-400">
              Enter your email and we&apos;ll send you a link to reset your
              password.
            </p>

            {error && (
              <div className="mb-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1 block text-sm text-gray-400">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]"
                  placeholder="you@example.com"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-[#C6FF00] py-3 font-bold text-[#111827] transition hover:bg-[#a8d600] disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="mx-auto h-5 w-5 animate-spin" />
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-400">
              Remember your password?{" "}
              <Link href="/login" className="text-[#C6FF00] hover:underline">
                Log in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
