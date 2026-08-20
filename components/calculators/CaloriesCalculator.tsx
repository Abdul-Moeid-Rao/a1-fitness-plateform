"use client";

import { useState } from "react";
import CalculatorLayout from "./CalculatorLayout";
import { calcBMR, calcTDEE, calcDailyCalories } from "@/lib/calculators";

const activityOptions = [
  { value: "sedentary", label: "Sedentary" },
  { value: "light", label: "Light (1-3 days/week)" },
  { value: "moderate", label: "Moderate (3-5 days/week)" },
  { value: "active", label: "Active (6-7 days/week)" },
  { value: "very_active", label: "Very Active" },
];

const goalOptions = [
  { value: "lose", label: "Lose Fat (−500 kcal)" },
  { value: "maintain", label: "Maintain Weight" },
  { value: "gain", label: "Build Muscle (+300 kcal)" },
];

export default function CaloriesCalculator({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activity, setActivity] = useState("moderate");
  const [goal, setGoal] = useState("maintain");

  const w = parseFloat(weight);
  const h = parseFloat(height);
  const a = parseInt(age);
  const result =
    w > 0 && h > 0 && a > 0
      ? calcDailyCalories(calcTDEE(calcBMR({ weightKg: w, heightCm: h, age: a, gender }), activity), goal)
      : null;
  const gauge = result ? Math.min(100, (result / 5000) * 100) : 0;

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-[#111827] px-4 py-2.5 text-white outline-none focus:border-[#C6FF00]";

  return (
    <CalculatorLayout
      title="Daily Calorie Calculator"
      description="How many calories you should eat per day based on your goal."
      result={result}
      resultLabel="Daily Calorie Target"
      resultUnit="kcal/day"
      gaugePercent={gauge}
      inputs={{ weightKg: w, heightCm: h, age: a, gender, activityLevel: activity, goal }}
      calcType="calories"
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
        <div>
          <label className="mb-1 block text-sm text-gray-400">Activity Level</label>
          <select className={inputCls} value={activity} onChange={(e) => setActivity(e.target.value)}>
            {activityOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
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
