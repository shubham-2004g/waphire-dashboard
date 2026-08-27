import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = 5;
  const location = searchParams.get("location") || "";
  const skill = searchParams.get("skill") || "";

  const where: any = {};
  if (location) {
    where.location = { contains: location, mode: "insensitive" };
  }
  if (skill) {
    where.skills = { contains: skill, mode: "insensitive" };
  }

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.job.count({ where }),
  ]);

  return NextResponse.json({
    jobs,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}