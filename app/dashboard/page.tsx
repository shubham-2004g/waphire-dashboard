import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow">
        <h1 className="text-2xl font-semibold text-gray-900">Welcome to your Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Logged in as: <strong>{session.user?.email}</strong>
        </p>
        <p className="text-gray-600">
          Role: <strong>{(session.user as any)?.role}</strong>
        </p>
      </div>
    </div>
  );
}