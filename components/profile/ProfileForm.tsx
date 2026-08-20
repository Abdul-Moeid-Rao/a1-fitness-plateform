"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface Props {
  defaultValues: {
    name: string;
    heightCm: number | null;
    weightKg: number | null;
    age: number | null;
    gender: string | null;
    activityLevel: string | null;
  };
}

export default function ProfileForm({ defaultValues }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: defaultValues.name,
    heightCm: defaultValues.heightCm?.toString() ?? "",
    weightKg: defaultValues.weightKg?.toString() ?? "",
    age: defaultValues.age?.toString() ?? "",
    gender: defaultValues.gender ?? "",
    activityLevel: defaultValues.activityLevel ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          heightCm: form.heightCm ? parseFloat(form.heightCm) : null,
          weightKg: form.weightKg ? parseFloat(form.weightKg) : null,
          age: form.age ? parseInt(form.age) : null,
          gender: form.gender || null,
          activityLevel: form.activityLevel || null,
        }),
      });

      if (res.ok) {
        setMessage("Profile saved!");
        router.refresh();
      } else {
        setMessage("Failed to save. Try again.");
      }
    } catch {
      setMessage("Network error. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#1f2937] p-6"
    >
      {message && (
        <div className="mb-4 rounded-lg bg-[#C6FF00]/10 px-4 py-2 text-sm text-[#C6FF00]">
          {message}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-gray-400">Name</label>
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Age</label>
          <input
            type="number"
            className={inputCls}
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Height (cm)</label>
          <input
            type="number"
            step="0.1"
            className={inputCls}
            value={form.heightCm}
            onChange={(e) => update("heightCm", e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Weight (kg)</label>
          <input
            type="number"
            step="0.1"
            className={inputCls}
            value={form.weightKg}
            onChange={(e) => update("weightKg", e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Gender</label>
          <select
            className={inputCls}
            value={form.gender}
            onChange={(e) => update("gender", e.target.value)}
          >
            <option value="">Select…</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">
            Activity Level
          </label>
          <select
            className={inputCls}
            value={form.activityLevel}
            onChange={(e) => update("activityLevel", e.target.value)}
          >
            <option value="">Select…</option>
            <option value="sedentary">Sedentary</option>
            <option value="light">Lightly Active</option>
            <option value="moderate">Moderately Active</option>
            <option value="active">Very Active</option>
            <option value="very_active">Extra Active</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="mt-6 rounded-full bg-[#C6FF00] px-8 py-2.5 font-bold text-[#111827] transition hover:bg-[#a8d600] disabled:opacity-50"
      >
        {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : "Save Profile"}
      </button>
    </form>
  );
}
