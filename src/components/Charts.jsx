import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";

export default function Charts({ employees = [] }) {
  const growthData = [
    { month: "Jan", employees: 5 },
    { month: "Feb", employees: 6 },
    { month: "Mar", employees: 7 },
    { month: "Apr", employees: 8 },
    { month: "May", employees: 9 },
    { month: "Jun", employees: employees.length },
  ];

  const departmentData = Object.entries(
    employees.reduce((acc, employee) => {
      acc[employee.department] = (acc[employee.department] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="mb-5 text-xl font-bold">Employee Growth</h2>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="employees" stroke="#2563eb" strokeWidth={4} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="mb-5 text-xl font-bold">Department Snapshot</h2>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}