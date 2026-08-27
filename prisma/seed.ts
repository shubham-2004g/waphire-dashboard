import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create a test recruiter (agar already nahi hai)
  const recruiterPassword = await bcrypt.hash("recruiter123", 10);
  const recruiter = await prisma.user.upsert({
    where: { email: "recruiter@test.com" },
    update: {},
    create: {
      email: "recruiter@test.com",
      password: recruiterPassword,
      role: "RECRUITER",
    },
  });

  console.log("Recruiter ready:", recruiter.email);

  const jobs = [
    {
      title: "Frontend Developer",
      company: "TechNova",
      location: "Noida",
      skills: "React, JavaScript, CSS",
      description: "Build responsive web interfaces using React.",
    },
    {
      title: "Full Stack Developer (MERN)",
      company: "CodeCrafters",
      location: "Delhi",
      skills: "MongoDB, Express, React, Node.js",
      description: "Develop end-to-end web applications using the MERN stack.",
    },
    {
      title: "Backend Developer",
      company: "DataForge",
      location: "Gurgaon",
      skills: "Node.js, PostgreSQL, REST APIs",
      description: "Design and maintain scalable backend services.",
    },
    {
      title: "Software Engineer Intern",
      company: "InnoSoft",
      location: "Bangalore",
      skills: "Python, Java, DSA",
      description: "Work on core product features under mentorship.",
    },
    {
      title: "React Developer",
      company: "PixelWorks",
      location: "Pune",
      skills: "React, TypeScript, Tailwind",
      description: "Build pixel-perfect UI components for our SaaS platform.",
    },
    {
      title: "Junior Full Stack Engineer",
      company: "Webify",
      location: "Noida",
      skills: "React, Node.js, MySQL",
      description: "Support development of client-facing web applications.",
    },
    {
      title: "MERN Stack Developer",
      company: "AppSquad",
      location: "Delhi",
      skills: "MongoDB, Express, React, Node.js, JWT",
      description: "Build and maintain full-stack features with authentication.",
    },
    {
      title: "Associate Software Developer",
      company: "ByteBridge",
      location: "Gurgaon",
      skills: "JavaScript, React, Git",
      description: "Collaborate with senior engineers to ship new features.",
    },
  ];

  for (const job of jobs) {
    await prisma.job.create({ data: job });
  }

  console.log(`${jobs.length} jobs created.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });