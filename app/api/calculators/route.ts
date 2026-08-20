import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();

  if (!body.type || body.result == null) {
    return NextResponse.json(
      { error: "type and result are required" },
      { status: 400 }
    );
  }

  const record = await prisma.calculatorResult.create({
    data: {
      userId: session.user.id,
      type: body.type,
      inputs: body.inputs ?? {},
      result: body.result,
    },
  });

  return NextResponse.json(record, { status: 201 });
}

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results = await prisma.calculatorResult.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json(results);
}
