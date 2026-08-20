"use client";

import { useState } from "react";
import CalculatorLayout from "./CalculatorLayout";
import { calcBMR } from "@/lib/calculators";

export default function BMRCalculator({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");

  const w = parseFloat(weight);
  const h = parseFloat(height);
  const a = parseInt(age);
  const result = w > 0 && h > 0 && a > 0 ? calcBMR({ weightKg: w, heightCm: h, age: a, gender }) : null;
  const gauge = result ? Math.min(100, (result / 3000) * 100) : 0;

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <CalculatorLayout
      title="BMR Calculator"
      description="Basal Metabolic Rate — calories your body burns at complete rest (Mifflin-St Jeor equation)."
      result={result}
      resultLabel="Your BMR"
      resultUnit="kcal/day"
      gaugePercent={gauge}
      inputs={{ weightKg: w, heightCm: h, age: a, gender }}
      calcType="bmr"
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
        <div>
          <label className="mb-1 block text-sm text-gray-400">Age</label>
          <input type="number" className={inputCls} value={age} onChange={(e) => setAge(e.target.value)} placeholder="25" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-gray-400">Gender</label>
          <select className={inputCls} value={gender} onChange={(e) => setGender(e.target.value as "male" | "female")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}
