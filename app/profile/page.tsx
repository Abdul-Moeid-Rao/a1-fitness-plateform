import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ProfileForm from "@/components/profile/ProfileForm";
import CalculatorHistory from "@/components/profile/CalculatorHistory";
import ProgressSection from "@/components/profile/ProgressSection";

export const metadata = { title: "My Account" };

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      calculatorResults: { orderBy: { createdAt: "desc" }, take: 20 },
      progress: { orderBy: { date: "desc" }, take: 20 },
    },
  });

  if (!user) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold">
        My <span className="text-[#C6FF00]">Account</span>
      </h1>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-1">
          {[
            { id: "profile", label: "Profile" },
            { id: "calculators", label: "Calculator History" },
            { id: "progress", label: "Progress" },
          ].map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-[#C6FF00]"
            >
              {tab.label}
            </a>
          ))}
        </aside>

        {/* Content */}
        <div className="space-y-12">
          <section id="profile">
            <h2 className="mb-4 text-xl font-semibold">Profile Details</h2>
            <ProfileForm
              defaultValues={{
                name: user.name ?? "",
                heightCm: user.heightCm,
                weightKg: user.weightKg,
                age: user.age,
                gender: user.gender,
                activityLevel: user.activityLevel,
              }}
            />
          </section>

          <section id="calculators">
            <h2 className="mb-4 text-xl font-semibold">Calculator History</h2>
            <CalculatorHistory results={user.calculatorResults} />
          </section>

          <section id="progress">
            <h2 className="mb-4 text-xl font-semibold">Progress Records</h2>
            <ProgressSection records={user.progress} />
          </section>
        </div>
      </div>
    </div>
  );
}
