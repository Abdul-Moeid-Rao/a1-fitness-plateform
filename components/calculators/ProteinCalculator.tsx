"use client";

import { useState } from "react";
import CalculatorLayout from "./CalculatorLayout";
import { calcProtein } from "@/lib/calculators";

const goalOptions = [
  { value: "lose", label: "Lose Fat (2.2 g/kg)" },
  { value: "maintain", label: "Maintain (1.6 g/kg)" },
  { value: "gain", label: "Build Muscle (1.8 g/kg)" },
];

export default function ProteinCalculator({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("maintain");

  const w = parseFloat(weight);
  const result = w > 0 ? calcProtein(w, goal) : null;
  const gauge = result ? Math.min(100, (result / 300) * 100) : 0;

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <CalculatorLayout
      title="Protein Calculator"
      description="Daily protein intake recommendation based on your weight and goal."
      result={result}
      resultLabel="Daily Protein Target"
      resultUnit="grams/day"
      gaugePercent={gauge}
      inputs={{ weightKg: w, goal }}
      calcType="protein"
      isLoggedIn={isLoggedIn}
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-400">Weight (kg)</label>
          <input type="number" step="0.1" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Goal</label>
          <select className={inputCls} value={goal} onChange={(e) => setGoal(e.target.value)}>
            {goalOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}
