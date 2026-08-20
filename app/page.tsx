import Link from "next/link";
import Image from "next/image";
import {
  Dumbbell,
  Calculator,
  TrendingUp,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";

const features = [
  {
    icon: Dumbbell,
    image: "/images/features/exercises.jpg",
    title: "Exercise Library",
    description:
      "50+ exercises with detailed instructions, filtered by muscle group, equipment, and difficulty level.",
    href: "/exercises",
  },
  {
    icon: Calculator,
    image: "/images/features/calculators.jpg",
    title: "Health Calculators",
    description:
      "BMI, BMR, TDEE, calorie, protein, and water intake calculators with instant results and profile saving.",
    href: "/calculators",
  },
  {
    icon: TrendingUp,
    image: "/images/features/progress.jpg",
    title: "Progress Tracking",
    description:
      "Log your weight, body fat, and measurements over time. Visualize your fitness journey.",
    href: "/profile",
  },
  {
    icon: BookOpen,
    image: "/images/features/articles.jpg",
    title: "Expert Articles",
    description:
      "Training tips, nutrition guides, and recovery strategies written by fitness professionals.",
    href: "/blog",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Athlete training in the gym"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1420]/95 via-[#111827]/85 to-[#111827]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="mb-4 inline-block rounded-full border border-[#C6FF00]/30 bg-[#C6FF00]/10 px-4 py-1.5 text-sm font-semibold text-[#C6FF00]">
              Your Fitness Journey Starts Here
            </p>
            <h1 className="mb-6 text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
              Train{" "}
              <span className="text-[#C6FF00]">Smarter</span>,
              <br />
              Not Harder
            </h1>
            <p className="mb-8 text-lg text-gray-300 sm:text-xl">
              Access 50+ exercises, 6 health calculators, and expert content —
              all in one platform built for results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6FF00] px-8 py-3.5 font-bold text-[#111827] transition hover:bg-[#a8d600]"
              >
                Get Started Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/exercises"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3.5 font-semibold transition hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                Browse Exercises
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: 50, suffix: "+", label: "Exercises" },
              { value: 6, suffix: "", label: "Calculators" },
              { value: 100, suffix: "+", label: "Articles" },
              { value: 1000, suffix: "+", label: "Users" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-4xl font-extrabold text-[#C6FF00] sm:text-5xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <h2 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
          Everything You Need to{" "}
          <span className="text-[#C6FF00]">Succeed</span>
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-gray-400">
          From exercise discovery to progress tracking, we&apos;ve got every
          tool you need.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="card-lift group overflow-hidden rounded-2xl border border-white/10 bg-[#1f2937]"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={f.image}
                  alt={f.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] via-[#1f2937]/10 to-transparent" />
              </div>
              <div className="p-6">
                <f.icon className="mb-4 h-10 w-10 text-[#C6FF00]" />
                <h3 className="mb-2 text-lg font-semibold group-hover:text-[#C6FF00]">
                  {f.title}
                </h3>
                <p className="text-sm text-gray-400">{f.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10">
        <Image
          src="/images/cta.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1420]/80" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1420]/90 via-transparent to-[#111827]/70" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Ready to <span className="text-[#C6FF00]">Level Up</span>?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-gray-300">
            Join thousands of members tracking their fitness journey with Lift
            Club.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-[#C6FF00] px-10 py-4 text-lg font-bold text-[#111827] transition hover:bg-[#a8d600]"
          >
            Create Free Account <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
