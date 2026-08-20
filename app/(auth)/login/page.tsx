"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { signIn } from "@/lib/auth-client";
import { Dumbbell, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await signIn.email({ email, password });

    if (error) {
      setError(error.message ?? "Invalid credentials");
      setLoading(false);
    } else {
      router.push("/profile");
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#1f2937] lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <Image
            src="/images/auth.jpg"
            alt="Training in the gym"
            fill
            priority
            sizes="(max-width: 1024px) 0px, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/95 via-[#111827]/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <Dumbbell className="mb-4 h-8 w-8 text-[#C6FF00]" />
            <h2 className="text-2xl font-bold leading-snug">
              Train smarter,
              <br />
              track everything.
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              50+ exercises, 6 health calculators, and progress tracking — all
              free.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-6 flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-[#C6FF00] lg:hidden" />
            <h1 className="text-2xl font-bold">Welcome Back</h1>
          </div>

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

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label htmlFor="password" className="text-sm text-gray-400">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#C6FF00] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]"
                placeholder="Your password"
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
                "Log In"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#C6FF00] hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
