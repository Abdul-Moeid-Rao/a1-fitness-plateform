import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import CalculatorsHub from "@/components/calculators/CalculatorsHub";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Health Calculators" };

export default async function CalculatorsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <>
      <PageBanner
        image="/images/features/calculators.jpg"
        title="Health"
        accent="Calculators"
        description={
          session?.user
            ? "Get instant results for BMI, BMR, TDEE, calories, protein, and water intake. Results are saved to your profile."
            : "Get instant results for BMI, BMR, TDEE, calories, protein, and water intake. Log in to save results to your profile."
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <CalculatorsHub isLoggedIn={!!session?.user} />
      </div>
    </>
  );
}
