"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import BMICalculator from "./BMICalculator";
import BMRCalculator from "./BMRCalculator";
import TDEECalculator from "./TDEECalculator";
import CaloriesCalculator from "./CaloriesCalculator";
import ProteinCalculator from "./ProteinCalculator";
import WaterCalculator from "./WaterCalculator";

const tabs = [
  { id: "bmi", label: "BMI" },
  { id: "bmr", label: "BMR" },
  { id: "tdee", label: "TDEE" },
  { id: "calories", label: "Calories" },
  { id: "protein", label: "Protein" },
  { id: "water", label: "Water" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function CalculatorsHub({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [active, setActive] = useState<TabId>("bmi");

  return (
    <div>
      {/* Tab bar */}
      <div className="mb-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition",
              active === tab.id
                ? "bg-[#C6FF00] text-[#111827]"
                : "border border-white/10 text-gray-300 hover:border-[#C6FF00]/50 hover:text-[#C6FF00]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Calculator panels */}
      {active === "bmi" && <BMICalculator isLoggedIn={isLoggedIn} />}
      {active === "bmr" && <BMRCalculator isLoggedIn={isLoggedIn} />}
      {active === "tdee" && <TDEECalculator isLoggedIn={isLoggedIn} />}
      {active === "calories" && <CaloriesCalculator isLoggedIn={isLoggedIn} />}
      {active === "protein" && <ProteinCalculator isLoggedIn={isLoggedIn} />}
      {active === "water" && <WaterCalculator isLoggedIn={isLoggedIn} />}
    </div>
  );
}
