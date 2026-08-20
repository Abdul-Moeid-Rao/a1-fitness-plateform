"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserProgress } from "@prisma/client";
import { Loader2, Plus, Trash2 } from "lucide-react";

export default function ProgressSection({
  records,
}: {
  records: UserProgress[];
}) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    weightKg: "",
    bodyFat: "",
    chestCm: "",
    waistCm: "",
    armsCm: "",
    note: "",
  });

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weightKg: form.weightKg ? parseFloat(form.weightKg) : null,
          bodyFat: form.bodyFat ? parseFloat(form.bodyFat) : null,
          chestCm: form.chestCm ? parseFloat(form.chestCm) : null,
          waistCm: form.waistCm ? parseFloat(form.waistCm) : null,
          armsCm: form.armsCm ? parseFloat(form.armsCm) : null,
          note: form.note || null,
        }),
      });
      setShowForm(false);
      setForm({ weightKg: "", bodyFat: "", chestCm: "", waistCm: "", armsCm: "", note: "" });
      router.refresh();
    } catch {
      // ignore network failures; do not let them become unhandled rejections
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await fetch(`/api/progress/${id}`, { method: "DELETE" });
    } catch {
      // ignore network failures; do not let them become unhandled rejections
    }
    router.refresh();
  }

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-sm text-white outline-none focus:border-[#C6FF00]";

  return (
    <div className="space-y-4">
      <button
        onClick={() => setShowForm(!showForm)}
        className="flex items-center gap-2 rounded-full border border-[#C6FF00] px-5 py-2 text-sm font-semibold text-[#C6FF00] transition hover:bg-[#C6FF00] hover:text-[#111827]"
      >
        <Plus className="h-4 w-4" /> Add Entry
      </button>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-white/10 bg-[#1f2937] p-6"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="number"
              step="0.1"
              placeholder="Weight (kg)"
              className={inputCls}
              value={form.weightKg}
              onChange={(e) => update("weightKg", e.target.value)}
            />
            <input
              type="number"
              step="0.1"
              placeholder="Body Fat %"
              className={inputCls}
              value={form.bodyFat}
              onChange={(e) => update("bodyFat", e.target.value)}
            />
            <input
              type="number"
              step="0.1"
              placeholder="Chest (cm)"
              className={inputCls}
              value={form.chestCm}
              onChange={(e) => update("chestCm", e.target.value)}
            />
            <input
              type="number"
              step="0.1"
              placeholder="Waist (cm)"
              className={inputCls}
              value={form.waistCm}
              onChange={(e) => update("waistCm", e.target.value)}
            />
            <input
              type="number"
              step="0.1"
              placeholder="Arms (cm)"
              className={inputCls}
              value={form.armsCm}
              onChange={(e) => update("armsCm", e.target.value)}
            />
            <input
              placeholder="Note"
              className={inputCls}
              value={form.note}
              onChange={(e) => update("note", e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="mt-4 rounded-full bg-[#C6FF00] px-6 py-2 text-sm font-bold text-[#111827] disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save"}
          </button>
        </form>
      )}

      {records.length === 0 ? (
        <p className="rounded-2xl border border-white/10 bg-[#1f2937] p-6 text-gray-400">
          No progress records yet. Add your first entry above.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#1f2937]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-400">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Weight</th>
                <th className="px-4 py-3 font-medium">Body Fat</th>
                <th className="px-4 py-3 font-medium">Chest</th>
                <th className="px-4 py-3 font-medium">Waist</th>
                <th className="px-4 py-3 font-medium">Arms</th>
                <th className="px-4 py-3 font-medium">Note</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} className="border-b border-white/5 last:border-0">
                  <td className="px-4 py-3 text-gray-400">
                    {new Date(r.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">{r.weightKg ?? "—"} kg</td>
                  <td className="px-4 py-3">{r.bodyFat ?? "—"}%</td>
                  <td className="px-4 py-3">{r.chestCm ?? "—"} cm</td>
                  <td className="px-4 py-3">{r.waistCm ?? "—"} cm</td>
                  <td className="px-4 py-3">{r.armsCm ?? "—"} cm</td>
                  <td className="px-4 py-3 text-gray-400">{r.note ?? "—"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-gray-500 hover:text-red-400"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
