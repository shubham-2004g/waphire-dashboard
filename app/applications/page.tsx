"use client";

import { useEffect, useState } from "react";

type Application = {
  id: string;
  status: string;
  createdAt: string;
  job: {
    title: string;
    company: string;
    location: string;
  };
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/applications")
      .then((res) => res.json())
      .then((data) => {
        setApplications(data.applications || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-xl font-semibold text-gray-900">My Applications</h1>

        {loading ? (
          <p className="mt-4 text-gray-600">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="mt-4 text-gray-600">You haven&apos;t applied to any jobs yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="rounded-lg bg-white p-4 shadow">
                <h2 className="font-semibold text-gray-900">{app.job.title}</h2>
                <p className="text-sm text-gray-600">
                  {app.job.company} — {app.job.location}
                </p>
                <span className="mt-2 inline-block rounded bg-gray-200 px-2 py-1 text-xs font-medium text-gray-800">
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}