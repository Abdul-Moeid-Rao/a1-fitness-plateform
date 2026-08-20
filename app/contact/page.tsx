"use client";

import { useState } from "react";
import { Mail, Loader2, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSent(true);
      } else {
        const data = await res.json();
        setError(data.error ?? "Failed to send. Try again.");
      }
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <>
      <PageBanner
        image="/images/about-community.jpg"
        title="Get in"
        accent="Touch"
        description="Have a question, suggestion, or just want to say hi? We'd love to hear from you."
      />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      {sent ? (
        <div className="rounded-2xl border border-[#C6FF00]/30 bg-[#1f2937] p-8 text-center">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-[#C6FF00]" />
          <h2 className="mb-2 text-xl font-semibold">Message Sent!</h2>
          <p className="text-gray-400">
            We&apos;ll get back to you within 24–48 hours.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/10 bg-[#1f2937] p-6"
        >
          {error && (
            <div className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-gray-400">Name</label>
              <input
                required
                className={inputCls}
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-gray-400">Email</label>
              <input
                type="email"
                required
                className={inputCls}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Subject</label>
            <input
              className={inputCls}
              value={form.subject}
              onChange={(e) => update("subject", e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">Message</label>
            <textarea
              required
              rows={5}
              className={inputCls}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="flex items-center gap-2 rounded-full bg-[#C6FF00] px-8 py-3 font-bold text-[#111827] transition hover:bg-[#a8d600] disabled:opacity-50"
          >
            {sending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Mail className="h-4 w-4" /> Send Message
              </>
            )}
          </button>
        </form>
      )}
      </div>
    </>
  );
}
