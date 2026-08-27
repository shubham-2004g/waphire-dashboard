"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [completion, setCompletion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load existing profile
  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data.profile) {
          setName(data.profile.name || "");
          setBio(data.profile.bio || "");
          setLocation(data.profile.location || "");
          setSkills(data.profile.skills || "");
        }
        setCompletion(data.completion || 0);
        setLoading(false);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, bio, location, skills }),
    });

    const data = await res.json();
    setCompletion(data.completion || 0);
    setSaving(false);
    setMessage("Profile saved!");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-lg rounded-lg bg-white p-6 shadow">
        <h1 className="text-xl font-semibold text-gray-900">My Profile</h1>

        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Profile completion</span>
            <span>{completion}%</span>
          </div>
          <div className="mt-1 h-2 w-full rounded bg-gray-200">
            <div
              className="h-2 rounded bg-black transition-all"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        {message && (
          <p className="mt-3 text-sm text-green-600">{message}</p>
        )}

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <div>
            <label className="text-sm text-gray-700">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded border p-2 text-gray-900"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded border p-2 text-gray-900"
              placeholder="Tell us about yourself"
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded border p-2 text-gray-900"
              placeholder="e.g. Noida, India"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700">Skills</label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full rounded border p-2 text-gray-900"
              placeholder="e.g. React, Node.js, MongoDB"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded bg-black p-2 text-white disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}