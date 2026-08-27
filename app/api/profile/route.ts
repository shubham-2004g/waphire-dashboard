import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function calculateCompletion(profile: {
  name?: string | null;
  bio?: string | null;
  location?: string | null;
  skills?: string | null;
}) {
  const fields = [profile.name, profile.bio, profile.location, profile.skills];
  const filled = fields.filter((f) => f && f.trim().length > 0).length;
  return Math.round((filled / fields.length) * 100);
}

// GET current user's profile
export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await prisma.profile.findUnique({
    where: { userId: (session.user as any).id },
  });

  const completion = profile ? calculateCompletion(profile) : 0;

  return NextResponse.json({ profile, completion });
}

// CREATE or UPDATE profile
export async function PUT(req: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, bio, location, skills } = body;

  const userId = (session.user as any).id;

  const profile = await prisma.profile.upsert({
    where: { userId },
    update: { name, bio, location, skills },
    create: { userId, name, bio, location, skills },
  });

  const completion = calculateCompletion(profile);

  return NextResponse.json({ profile, completion });
}