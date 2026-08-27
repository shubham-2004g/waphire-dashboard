import { describe, it, expect, vi, beforeAll, afterAll } from "vitest";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

vi.mock("@/auth", () => ({
  auth: vi.fn(),
}));

import { auth } from "@/auth";
import { GET } from "../app/api/applications/[id]/route";

const prisma = new PrismaClient();

let candidateA: any;
let candidateB: any;
let job: any;
let application: any;

beforeAll(async () => {
  const password = await bcrypt.hash("test1234", 10);

  candidateA = await prisma.user.create({
    data: { email: `candA-${Date.now()}@test.com`, password, role: "CANDIDATE" },
  });

  candidateB = await prisma.user.create({
    data: { email: `candB-${Date.now()}@test.com`, password, role: "CANDIDATE" },
  });

  job = await prisma.job.create({
    data: {
      title: "Test Job",
      company: "Test Co",
      location: "Remote",
      skills: "Testing",
      description: "A job for testing",
    },
  });

  application = await prisma.application.create({
    data: { candidateId: candidateA.id, jobId: job.id },
  });
});

afterAll(async () => {
  await prisma.application.deleteMany({ where: { jobId: job.id } });
  await prisma.job.delete({ where: { id: job.id } });
  await prisma.user.delete({ where: { id: candidateA.id } });
  await prisma.user.delete({ where: { id: candidateB.id } });
  await prisma.$disconnect();
});

describe("Application authorization", () => {
  it("returns 403 when candidate B tries to access candidate A's application", async () => {
    (auth as any).mockResolvedValue({
      user: { id: candidateB.id, email: candidateB.email, role: "CANDIDATE" },
    });

    const req = new Request(`http://localhost/api/applications/${application.id}`);
    const res = await GET(req, { params: Promise.resolve({ id: application.id }) });

    expect(res.status).toBe(403);
  });

  it("returns 200 when candidate A accesses their own application", async () => {
    (auth as any).mockResolvedValue({
      user: { id: candidateA.id, email: candidateA.email, role: "CANDIDATE" },
    });

    const req = new Request(`http://localhost/api/applications/${application.id}`);
    const res = await GET(req, { params: Promise.resolve({ id: application.id }) });

    expect(res.status).toBe(200);
  });
});
