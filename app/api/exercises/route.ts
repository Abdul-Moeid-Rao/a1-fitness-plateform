import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/exercises — public, list all exercises
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? undefined;
  const muscle = searchParams.get("muscle") ?? undefined;
  const equipment = searchParams.get("equipment") ?? undefined;
  const difficulty = searchParams.get("difficulty") ?? undefined;

  const exercises = await prisma.exercise.findMany({
    where: {
      ...(q ? { name: { contains: q, mode: "insensitive" } } : {}),
      ...(muscle ? { muscleGroup: { in: muscle.split(",") } } : {}),
      ...(equipment ? { equipment: { in: equipment.split(",") } } : {}),
      ...(difficulty ? { difficulty: { in: difficulty.split(",") } } : {}),
    },
    orderBy: { name: "asc" },
  });

  return NextResponse.json(exercises);
}

// POST /api/exercises — admin only, create exercise
export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { name, slug, muscleGroup, equipment, difficulty, instructions } = body;

  if (!name || !slug || !muscleGroup || !equipment || !difficulty || !instructions) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const exercise = await prisma.exercise.create({
    data: { name, slug, muscleGroup, equipment, difficulty, instructions },
  });

  return NextResponse.json(exercise, { status: 201 });
}
