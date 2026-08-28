import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Recruitment() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.recruitment().then(setJobs).catch((error) => console.error(error));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Recruitment</h1>
        <p className="text-gray-500">Manage open roles and application volume.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {jobs.map((job) => (
          <div key={job.id} className="rounded-xl bg-white p-6 shadow">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">{job.title}</h3>
              <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">{job.status}</span>
            </div>
            <p className="mt-2 text-gray-500">Department: {job.department}</p>
            <p className="mt-2 text-gray-500">Applicants: {job.applicants}</p>
          </div>
        ))}
      </div>
    </div>
  );
}