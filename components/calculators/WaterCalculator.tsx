"use client";

import { useState } from "react";
import CalculatorLayout from "./CalculatorLayout";
import { calcWater } from "@/lib/calculators";

const activityOptions = [
  { value: "sedentary", label: "Sedentary" },
  { value: "light", label: "Light (1-3 days/week)" },
  { value: "moderate", label: "Moderate (3-5 days/week)" },
  { value: "active", label: "Active (6-7 days/week)" },
  { value: "very_active", label: "Very Active" },
];

export default function WaterCalculator({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("moderate");

  const w = parseFloat(weight);
  const result = w > 0 ? calcWater(w, activity) : null;
  const gauge = result ? Math.min(100, (result / 6) * 100) : 0;

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <CalculatorLayout
      title="Water Intake Calculator"
      description="Recommended daily water intake based on your weight and activity level."
      result={result}
      resultLabel="Daily Water Target"
      resultUnit="litres/day"
      gaugePercent={gauge}
      inputs={{ weightKg: w, activityLevel: activity }}
      calcType="water"
      isLoggedIn={isLoggedIn}
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-400">Weight (kg)</label>
          <input type="number" step="0.1" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Activity Level</label>
          <select className={inputCls} value={activity} onChange={(e) => setActivity(e.target.value)}>
            {activityOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}
