import Image from "next/image";
import { Dumbbell, Target, Users, Award } from "lucide-react";

export const metadata = { title: "About Us" };

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every tool and article is designed to help you achieve measurable progress.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We believe fitness is better together. Join a supportive community of lifters.",
  },
  {
    icon: Award,
    title: "Expert Content",
    description:
      "Our articles and exercise guides are written and reviewed by certified trainers.",
  },
  {
    icon: Dumbbell,
    title: "Accessible for All",
    description:
      "From beginners to advanced athletes, our platform scales with your journey.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="mb-6 text-4xl font-bold">
            About <span className="text-[#C6FF00]">PulseFit</span>
          </h1>
          <p className="mb-4 text-lg text-gray-300">
            PulseFit was founded with a simple mission: make fitness knowledge
            and tools accessible to everyone, for free.
          </p>
          <p className="mb-4 text-gray-400">
            We started as a small group of trainers and developers who were
            frustrated by paywalled workout plans and inaccurate calculators. So
            we built the platform we wished existed — a comprehensive exercise
            library, precise health calculators, and no-nonsense articles, all
            wrapped in a clean interface.
          </p>
          <p className="text-gray-400">
            Today, PulseFit serves thousands of members across Pakistan and
            beyond, helping them train smarter, eat better, and track their
            progress every step of the way.
          </p>
        </div>

        <div className="relative">
          <Image
            src="/images/about-main.jpg"
            alt="PulseFit gym facility"
            width={1200}
            height={800}
            className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover"
          />
          <div className="card-lift absolute -bottom-6 -left-2 rounded-2xl border border-white/10 bg-[#1f2937] p-5 sm:-left-6">
            <div className="text-3xl font-extrabold text-[#C6FF00]">1000+</div>
            <p className="text-sm text-gray-400">Active members</p>
          </div>
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden rounded-2xl border border-white/10">
        <Image
          src="/images/about-community.jpg"
          alt="PulseFit training community"
          width={1600}
          height={600}
          className="h-64 w-full object-cover sm:h-72"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/70 to-transparent" />
        <div className="absolute inset-0 flex items-center px-8 sm:px-12">
          <p className="max-w-md text-xl font-semibold leading-snug sm:text-2xl">
            &ldquo;Fitness is better together.&rdquo;
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div
            key={v.title}
            className="card-lift rounded-2xl border border-white/10 bg-[#1f2937] p-6"
          >
            <v.icon className="mb-4 h-8 w-8 text-[#C6FF00]" />
            <h3 className="mb-2 font-semibold">{v.title}</h3>
            <p className="text-sm text-gray-400">{v.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
