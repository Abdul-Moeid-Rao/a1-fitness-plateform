import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { exerciseImage } from "@/lib/images";
import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Exercise Library" };

const muscleGroups = ["chest", "back", "legs", "shoulders", "arms", "core"];
const equipmentTypes = ["bodyweight", "dumbbell", "barbell", "machine", "cable", "kettlebell", "band"];
const difficulties = ["beginner", "intermediate", "advanced"];

const difficultyColors: Record<string, string> = {
  beginner: "bg-green-500/20 text-green-400",
  intermediate: "bg-yellow-500/20 text-yellow-400",
  advanced: "bg-red-500/20 text-red-400",
};

interface Props {
  searchParams: Promise<{
    q?: string;
    muscle?: string | string[];
    equipment?: string | string[];
    difficulty?: string | string[];
  }>;
}

export default async function ExercisesPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q ?? "";
  const muscles = Array.isArray(params.muscle) ? params.muscle : params.muscle ? [params.muscle] : [];
  const equipment = Array.isArray(params.equipment) ? params.equipment : params.equipment ? [params.equipment] : [];
  const difficulty = Array.isArray(params.difficulty) ? params.difficulty : params.difficulty ? [params.difficulty] : [];

  const exercises = await prisma.exercise.findMany({
    where: {
      ...(query && {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { instructions: { contains: query, mode: "insensitive" } },
        ],
      }),
      ...(muscles.length > 0 && { muscleGroup: { in: muscles } }),
      ...(equipment.length > 0 && { equipment: { in: equipment } }),
      ...(difficulty.length > 0 && { difficulty: { in: difficulty } }),
    },
    orderBy: { name: "asc" },
  });

  function buildUrl(key: string, value: string, checked: boolean) {
    const p = new URLSearchParams();
    if (query) p.set("q", query);

    const current = key === "muscle" ? muscles : key === "equipment" ? equipment : difficulty;
    const updated = checked ? [...current, value] : current.filter((v) => v !== value);
    updated.forEach((v) => p.append(key, v));

    // Keep other filters
    if (key !== "muscle") muscles.forEach((v) => p.append("muscle", v));
    if (key !== "equipment") equipment.forEach((v) => p.append("equipment", v));
    if (key !== "difficulty") difficulty.forEach((v) => p.append("difficulty", v));

    return `/exercises?${p.toString()}`;
  }

  return (
    <>
      <PageBanner
        image="/images/features/exercises.jpg"
        title="Exercise"
        accent="Library"
        description="Search and filter 50+ exercises by muscle group, equipment, and difficulty."
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="mb-8 text-gray-400">
        {exercises.length} exercise{exercises.length !== 1 ? "s" : ""} found
      </p>

      {/* Search */}
      <form className="mb-8" action="/exercises" method="GET">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Search exercises…"
            className="w-full rounded-full border border-white/10 bg-[#1f2937] py-3 pl-10 pr-4 text-white outline-none focus:border-[#C6FF00]"
          />
        </div>
        {/* Preserve filters in search */}
        {muscles.map((m) => <input key={m} type="hidden" name="muscle" value={m} />)}
        {equipment.map((e) => <input key={e} type="hidden" name="equipment" value={e} />)}
        {difficulty.map((d) => <input key={d} type="hidden" name="difficulty" value={d} />)}
      </form>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Sidebar Filters */}
        <aside className="space-y-6">
          <FilterGroup
            title="Muscle Group"
            options={muscleGroups}
            selected={muscles}
            buildUrl={(v, c) => buildUrl("muscle", v, c)}
          />
          <FilterGroup
            title="Equipment"
            options={equipmentTypes}
            selected={equipment}
            buildUrl={(v, c) => buildUrl("equipment", v, c)}
          />
          <FilterGroup
            title="Difficulty"
            options={difficulties}
            selected={difficulty}
            buildUrl={(v, c) => buildUrl("difficulty", v, c)}
          />
        </aside>

        {/* Exercise Grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {exercises.map((ex) => (
            <Link
              key={ex.id}
              href={`/exercises/${ex.slug}`}
              className="card-lift group overflow-hidden rounded-2xl border border-white/10 bg-[#1f2937]"
            >
              <div className="relative h-36 overflow-hidden">
                <Image
                  src={ex.imageUrl ?? exerciseImage(ex.muscleGroup)}
                  alt={ex.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937] via-[#1f2937]/10 to-transparent" />
              </div>
              <div className="p-5">
                <div className="mb-3 flex items-start justify-between">
                  <h3 className="font-semibold group-hover:text-[#C6FF00]">
                    {ex.name}
                  </h3>
                  <span
                    className={`ml-2 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${difficultyColors[ex.difficulty]}`}
                  >
                    {ex.difficulty}
                  </span>
                </div>
                <div className="flex gap-2 text-xs text-gray-400">
                  <span className="rounded-full bg-white/5 px-2.5 py-1 capitalize">
                    {ex.muscleGroup}
                  </span>
                  <span className="rounded-full bg-white/5 px-2.5 py-1 capitalize">
                    {ex.equipment}
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {exercises.length === 0 && (
            <p className="col-span-full py-12 text-center text-gray-500">
              No exercises match your filters. Try broadening your search.
            </p>
          )}
        </div>
      </div>
      </div>
    </>
  );
}

function FilterGroup({
  title,
  options,
  selected,
  buildUrl,
}: {
  title: string;
  options: string[];
  selected: string[];
  buildUrl: (value: string, checked: boolean) => string;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </h3>
      <div className="space-y-2">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <Link
              key={opt}
              href={buildUrl(opt, !checked)}
              className="flex items-center gap-2.5 text-sm"
              scroll={false}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  checked
                    ? "border-[#C6FF00] bg-[#C6FF00] text-[#111827]"
                    : "border-white/20"
                }`}
              >
                {checked && "✓"}
              </span>
              <span className={checked ? "text-[#C6FF00]" : "text-gray-300"}>
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
