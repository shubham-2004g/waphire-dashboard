"use client";

import { useEffect, useState } from "react";

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  skills: string;
  description: string;
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [location, setLocation] = useState("");
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ [key: string]: string }>({});

  const fetchJobs = async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page: page.toString(),
      location,
      skill,
    });
    const res = await fetch(`/api/jobs?${params.toString()}`);
    const data = await res.json();
    setJobs(data.jobs || []);
    setTotalPages(data.totalPages || 1);
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const handleApply = async (jobId: string) => {
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId }),
    });
    const data = await res.json();

    if (res.ok) {
      setMessage((prev) => ({ ...prev, [jobId]: "Applied successfully!" }));
    } else {
      setMessage((prev) => ({ ...prev, [jobId]: data.error || "Failed to apply" }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-xl font-semibold text-gray-900">Job Listings</h1>

        <form onSubmit={handleFilter} className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Filter by location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded border p-2 text-gray-900 placeholder:text-gray-400"
          />
          <input
            type="text"
            placeholder="Filter by skill"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full rounded border p-2 text-gray-900 placeholder:text-gray-400"
          />
          <button
            type="submit"
            className="whitespace-nowrap rounded bg-black px-4 py-2 text-white"
          >
            Search
          </button>
        </form>

        {loading ? (
          <p className="mt-6 text-gray-600">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="mt-6 text-gray-600">No jobs found.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="rounded-lg bg-white p-4 shadow"
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  {job.title}
                </h2>
                <p className="text-sm text-gray-600">
                  {job.company} — {job.location}
                </p>
                <p className="mt-1 text-sm text-gray-500">{job.skills}</p>
                <p className="mt-2 text-sm text-gray-700">{job.description}</p>

                <button
                  onClick={() => handleApply(job.id)}
                  className="mt-3 rounded bg-black px-4 py-2 text-sm text-white"
                >
                  Apply
                </button>

                {message[job.id] && (
                  <p className="mt-2 text-sm text-gray-700">
                    {message[job.id]}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-between">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded border px-3 py-1 text-gray-700 disabled:opacity-40"
          >
            Previous
          </button>
          <span className="text-gray-600">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded border px-3 py-1 text-gray-700 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}