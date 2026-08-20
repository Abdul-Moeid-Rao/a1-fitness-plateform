import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { exerciseImage } from "@/lib/images";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const exercise = await prisma.exercise.findUnique({ where: { slug } });
  return { title: exercise?.name ?? "Exercise" };
}

const difficultyColors: Record<string, string> = {
  beginner: "bg-green-500/20 text-green-400",
  intermediate: "bg-yellow-500/20 text-yellow-400",
  advanced: "bg-red-500/20 text-red-400",
};

export default async function ExerciseDetailPage({ params }: Props) {
  const { slug } = await params;

  const exercise = await prisma.exercise.findUnique({ where: { slug } });
  if (!exercise) notFound();

  const related = await prisma.exercise.findMany({
    where: {
      muscleGroup: exercise.muscleGroup,
      id: { not: exercise.id },
    },
    take: 4,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/exercises"
        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#C6FF00]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Library
      </Link>

      <div className="rounded-2xl border border-white/10 bg-[#1f2937] p-8">
        <div className="relative mb-6 h-64 overflow-hidden rounded-xl">
          <Image
            src={exercise.imageUrl ?? exerciseImage(exercise.muscleGroup)}
            alt={exercise.name}
            fill
            sizes="(max-width: 896px) 100vw, 832px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937]/80 to-transparent" />
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">{exercise.name}</h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${difficultyColors[exercise.difficulty]}`}
          >
            {exercise.difficulty}
          </span>
        </div>

        <div className="mb-6 flex gap-2">
          <span className="rounded-full bg-white/5 px-3 py-1.5 text-sm capitalize text-gray-300">
            {exercise.muscleGroup}
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1.5 text-sm capitalize text-gray-300">
            {exercise.equipment}
          </span>
        </div>

        <h2 className="mb-3 text-lg font-semibold text-[#C6FF00]">
          Instructions
        </h2>
        <p className="leading-relaxed text-gray-300">{exercise.instructions}</p>
      </div>

      {/* Related Exercises */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">
            More <span className="capitalize text-[#C6FF00]">{exercise.muscleGroup}</span>{" "}
            Exercises
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((ex) => (
              <Link
                key={ex.id}
                href={`/exercises/${ex.slug}`}
                className="card-lift group overflow-hidden rounded-xl border border-white/10 bg-[#1f2937]"
              >
                <div className="relative h-28">
                  <Image
                    src={ex.imageUrl ?? exerciseImage(ex.muscleGroup)}
                    alt={ex.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937]/70 to-transparent" />
                </div>
                <div className="p-4">
                  <h3 className="font-medium hover:text-[#C6FF00]">{ex.name}</h3>
                  <p className="mt-1 text-xs text-gray-500 capitalize">
                    {ex.equipment} · {ex.difficulty}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
