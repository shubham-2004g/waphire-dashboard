import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Apply to a job
export async function POST(req: Request) {
  const session = await auth();
  if (!session || (session.user as any).role !== "CANDIDATE") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { jobId } = await req.json();
  const candidateId = (session.user as any).id;

  try {
    const application = await prisma.application.create({
      data: { candidateId, jobId },
    });
    return NextResponse.json({ application }, { status: 201 });
  } catch (err: any) {
    if (err.code === "P2002") {
      // Prisma unique constraint violation
      return NextResponse.json(
        { error: "You have already applied to this job" },
        { status: 409 }
      );
    }
    console.error(err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

// Get current candidate's applications
export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const candidateId = (session.user as any).id;

  const applications = await prisma.application.findMany({
    where: { candidateId },
    include: { job: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ applications });
}