"use client";

import { useState } from "react";
import CalculatorLayout from "./CalculatorLayout";
import { calcBMI, bmiCategory } from "@/lib/calculators";

export default function BMICalculator({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const w = parseFloat(weight);
  const h = parseFloat(height);
  const result = w > 0 && h > 0 ? calcBMI(w, h) : null;
  const category = result ? bmiCategory(result) : undefined;
  // Gauge: map BMI 14-40 to 0-100%
  const gauge = result ? Math.min(100, Math.max(0, ((result - 14) / 26) * 100)) : 0;

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <CalculatorLayout
      title="BMI Calculator"
      description="Body Mass Index measures your weight relative to your height."
      result={result}
      resultLabel="Your BMI"
      resultUnit="kg/m²"
      resultCategory={category}
      gaugePercent={gauge}
      inputs={{ weightKg: w, heightCm: h }}
      calcType="bmi"
      isLoggedIn={isLoggedIn}
    >
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-gray-400">Weight (kg)</label>
          <input type="number" step="0.1" className={inputCls} value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Height (cm)</label>
          <input type="number" step="0.1" className={inputCls} value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175" />
        </div>
      </div>
    </CalculatorLayout>
  );
}
