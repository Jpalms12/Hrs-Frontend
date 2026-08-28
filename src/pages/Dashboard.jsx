import { useEffect, useMemo, useState } from "react";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import { api } from "../lib/api";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [payroll, setPayroll] = useState([]);

  useEffect(() => {
    Promise.all([api.employees(), api.attendance(), api.leave(), api.payroll()])
      .then(([nextEmployees, nextAttendance, nextLeave, nextPayroll]) => {
        setEmployees(nextEmployees);
        setAttendance(nextAttendance);
        setLeaveRequests(nextLeave);
        setPayroll(nextPayroll);
      })
      .catch((error) => console.error(error));
  }, []);

  const recentActivities = useMemo(() => [
    { title: "Active employees", value: employees.filter((employee) => employee.status === "Active").length },
    { title: "Pending leave requests", value: leaveRequests.filter((entry) => entry.status === "Pending").length },
    { title: "Payroll processed", value: payroll.filter((entry) => entry.status === "Processed").length },
  ], [employees, leaveRequests, payroll]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-gray-500">A live view of workforce status and HR operations.</p>
      </div>

      <DashboardCards employees={employees} attendance={attendance} leaveRequests={leaveRequests} payroll={payroll} />

      <div className="mt-8">
        <Charts employees={employees} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {recentActivities.map((item) => (
          <div key={item.title} className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">{item.title}</p>
            <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}