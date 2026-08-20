"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";

interface Props {
  title: string;
  description: string;
  children: React.ReactNode; // form inputs
  result: number | null;
  resultLabel: string;
  resultUnit: string;
  resultCategory?: string;
  gaugePercent?: number; // 0-100 for the ring
  inputs: Record<string, unknown>;
  calcType: string;
  isLoggedIn: boolean;
}

export default function CalculatorLayout({
  title,
  description,
  children,
  result,
  resultLabel,
  resultUnit,
  resultCategory,
  gaugePercent = 0,
  inputs,
  calcType,
  isLoggedIn,
}: Props) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [saveError, setSaveError] = useState(false);

  async function handleSave() {
    if (result == null) return;
    setSaving(true);
    setSaveError(false);
    try {
      const res = await fetch("/api/calculators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: calcType, inputs, result }),
      });
      if (!res.ok) throw new Error("Failed to save");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  // SVG ring gauge
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (gaugePercent / 100) * circumference;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Left: Form */}
      <div className="rounded-2xl border border-white/10 bg-[#1f2937] p-6">
        <h2 className="mb-1 text-xl font-semibold">{title}</h2>
        <p className="mb-6 text-sm text-gray-400">{description}</p>
        {children}
      </div>

      {/* Right: Result */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1f2937] p-6">
        {result != null ? (
          <>
            {/* Ring gauge */}
            <div className="relative mb-4">
              <svg width="180" height="180" className="ring-gauge">
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#374151"
                  strokeWidth="10"
                />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="#C6FF00"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-[#C6FF00]">
                  {result.toFixed(1)}
                </span>
                <span className="text-xs text-gray-400">{resultUnit}</span>
              </div>
            </div>

            <p className="mb-1 text-lg font-semibold">{resultLabel}</p>
            {resultCategory && (
              <p className="mb-4 text-sm text-gray-400">{resultCategory}</p>
            )}

            {isLoggedIn && (
              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={handleSave}
                  disabled={saving || saved}
                  className="mt-2 flex items-center gap-2 rounded-full border border-[#C6FF00] px-6 py-2 text-sm font-semibold text-[#C6FF00] transition hover:bg-[#C6FF00] hover:text-[#111827] disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : saved ? (
                    "Saved!"
                  ) : (
                    <>
                      <Save className="h-4 w-4" /> Save to Profile
                    </>
                  )}
                </button>
                {saveError && (
                  <p className="text-xs text-red-400">
                    Could not save. Check your connection and try again.
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-gray-500">
            <p className="text-lg">Fill in the form</p>
            <p className="text-sm">Your result will appear here instantly</p>
          </div>
        )}
      </div>
    </div>
  );
}
