import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const records = await prisma.userProgress.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
  });

  return NextResponse.json(records);
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  const record = await prisma.userProgress.create({
    data: {
      userId: session.user.id,
      weightKg: body.weightKg ?? null,
      bodyFat: body.bodyFat ?? null,
      chestCm: body.chestCm ?? null,
      waistCm: body.waistCm ?? null,
      armsCm: body.armsCm ?? null,
      note: body.note ?? null,
    },
  });

  return NextResponse.json(record, { status: 201 });
}
