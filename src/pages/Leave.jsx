import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Leave() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    api.leave().then(setRequests).catch((error) => console.error(error));
  }, []);

  const updateStatus = (id, status) => {
    api.updateLeave(id, status).then(() => setRequests((current) => current.map((request) => (request.id === id ? { ...request, status } : request)))).catch((error) => console.error(error));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Leave Requests</h1>
        <p className="text-gray-500">Approve or reject employee leave requests.</p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Employee</th>
              <th className="px-4 py-3 text-left">Dates</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Reason</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b">
                <td className="px-4 py-3">{request.employeeName}</td>
                <td className="px-4 py-3">{request.startDate} → {request.endDate}</td>
                <td className="px-4 py-3">{request.type}</td>
                <td className="px-4 py-3">{request.reason}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-sm text-white ${request.status === "Approved" ? "bg-green-600" : request.status === "Rejected" ? "bg-red-600" : "bg-amber-600"}`}>
                    {request.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select value={request.status} onChange={(e) => updateStatus(request.id, e.target.value)} className="rounded-lg border border-slate-300 p-2">
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}