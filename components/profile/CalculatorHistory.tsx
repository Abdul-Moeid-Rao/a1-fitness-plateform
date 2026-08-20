import { CalculatorResult } from "@prisma/client";

const typeLabels: Record<string, string> = {
  bmi: "BMI",
  bmr: "BMR",
  tdee: "TDEE",
  calories: "Daily Calories",
  protein: "Protein Needs",
  water: "Water Intake",
};

export default function CalculatorHistory({
  results,
}: {
  results: CalculatorResult[];
}) {
  if (results.length === 0) {
    return (
      <p className="rounded-2xl border border-white/10 bg-[#1f2937] p-6 text-gray-400">
        No saved results yet. Visit the{" "}
        <a href="/calculators" className="text-[#C6FF00] hover:underline">
          Calculators
        </a>{" "}
        page to get started.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#1f2937]">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-gray-400">
            <th className="px-6 py-3 font-medium">Calculator</th>
            <th className="px-6 py-3 font-medium">Result</th>
            <th className="px-6 py-3 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.id} className="border-b border-white/5 last:border-0">
              <td className="px-6 py-3 font-medium text-[#C6FF00]">
                {typeLabels[r.type] ?? r.type}
              </td>
              <td className="px-6 py-3">{r.result.toFixed(1)}</td>
              <td className="px-6 py-3 text-gray-400">
                {new Date(r.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
