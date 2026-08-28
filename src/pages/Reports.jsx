import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";

export default function Reports() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  useEffect(() => { Promise.all([api.employees(), api.attendance(), api.leave()]).then(([employeeData, attendanceData, leaveData]) => { setEmployees(employeeData); setAttendance(attendanceData); setLeaveRequests(leaveData); }).catch((error) => console.error(error)); }, []);

  const summary = useMemo(() => ({
    totalEmployees: employees.length,
    activeEmployees: employees.filter((employee) => employee.status === "Active").length,
    presentCount: attendance.filter((entry) => entry.status === "Present").length,
    pendingLeaves: leaveRequests.filter((entry) => entry.status === "Pending").length,
  }), [employees, attendance, leaveRequests]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-gray-500">High-level summaries for HR decision making.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Employees", value: summary.totalEmployees },
          { label: "Active Employees", value: summary.activeEmployees },
          { label: "Present Today", value: summary.presentCount },
          { label: "Pending Leaves", value: summary.pendingLeaves },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{item.label}</p>
            <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}