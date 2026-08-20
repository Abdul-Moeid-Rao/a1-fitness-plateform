// ─── Pure calculator functions ────────────────────────────────────

export interface CalculatorInputs {
  weightKg: number;
  heightCm: number;
  age: number;
  gender: "male" | "female";
  activityLevel?: string;
}

export function calcBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export function calcBMR(inputs: CalculatorInputs): number {
  // Mifflin-St Jeor
  const base = 10 * inputs.weightKg + 6.25 * inputs.heightCm - 5 * inputs.age;
  return inputs.gender === "male" ? base + 5 : base - 161;
}

const activityMultipliers: Record<string, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calcTDEE(bmr: number, activityLevel: string): number {
  return bmr * (activityMultipliers[activityLevel] ?? 1.2);
}

export function calcDailyCalories(tdee: number, goal: string): number {
  switch (goal) {
    case "lose":
      return tdee - 500;
    case "gain":
      return tdee + 300;
    default:
      return tdee;
  }
}

export function calcProtein(weightKg: number, goal: string): number {
  // grams per kg
  switch (goal) {
    case "lose":
      return weightKg * 2.2;
    case "gain":
      return weightKg * 1.8;
    default:
      return weightKg * 1.6;
  }
}

export function calcWater(weightKg: number, activityLevel: string): number {
  // ml per kg base + activity bonus
  const base = weightKg * 35;
  const bonus =
    activityLevel === "active" || activityLevel === "very_active" ? 500 : 0;
  return base + bonus;
}
