import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";

export default function Attendance() {
  const [records, setRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => { api.attendance().then(setRecords).catch((error) => console.error(error)); }, []);

  const filteredRecords = useMemo(() => selectedDate ? records.filter((entry) => entry.date === selectedDate) : records, [records, selectedDate]);

  const updateStatus = (id, status) => {
    api.updateAttendance(id, status).then(() => setRecords((current) => current.map((entry) => (entry.id === id ? { ...entry, status } : entry)))).catch((error) => console.error(error));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Attendance Tracking</h1>
          <p className="text-gray-500">Track today's attendance and adjust statuses quickly.</p>
        </div>
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="rounded-lg border border-slate-300 p-3" />
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Employee</th>
              <th className="px-4 py-3 text-left">Employee ID</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((record) => (
              <tr key={record.id} className="border-b">
                <td className="px-4 py-3">{record.employeeName}</td>
                <td className="px-4 py-3">{record.employeeId}</td>
                <td className="px-4 py-3">{record.date}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-sm text-white ${record.status === "Present" ? "bg-green-600" : "bg-amber-600"}`}>
                    {record.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <select value={record.status} onChange={(e) => updateStatus(record.id, e.target.value)} className="rounded-lg border border-slate-300 p-2">
                    <option>Present</option>
                    <option>Absent</option>
                    <option>Late</option>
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