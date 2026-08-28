# Waphire Candidate Dashboard

A full-stack candidate dashboard built for the Waphire Full-Stack Engineer Intern assignment. Candidates can sign up, build a profile, browse jobs, and apply. Built using the reduced/staged scope (Section 8 of the brief) plus authorization testing.

**Live URL:** https://waphire-dashboard-nu.vercel.app/
**GitHub:** https://github.com/shubham-2004g/waphire-dashboard

## Test Credentials

| Role      | Email                     | Password      |
|-----------|----------------------------|----------------|
| Candidate | candidate1@test.com        | password123    |
| Recruiter | recruiter@test.com         | recruiter123   |

## Stack

- **Frontend + Backend:** Next.js (App Router) — chosen to keep frontend and API in one deployable unit, faster to build and deploy within the time constraint.
- **Database:** PostgreSQL (hosted on Neon, free tier)
- **ORM:** Prisma — for type-safe queries and version-controlled migrations
- **Auth:** NextAuth.js (Credentials provider) with bcrypt password hashing and JWT sessions
- **Testing:** Vitest
- **Deployment:** Vercel

## Setup & Run Instructions (verified on a clean checkout)

1. Clone the repo: