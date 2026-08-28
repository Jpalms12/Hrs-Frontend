import {
  FaUsers,
  FaUserCheck,
  FaMoneyBillWave,
  FaClipboardList,
} from "react-icons/fa";

export default function DashboardCards({ employees = [], attendance = [], leaveRequests = [], payroll = [] }) {
  const cards = [
    {
      title: "Employees",
      value: employees.length,
      icon: <FaUsers size={28} />,
      color: "bg-blue-600",
    },
    {
      title: "Present Today",
      value: attendance.filter((entry) => entry.status === "Present").length,
      icon: <FaUserCheck size={28} />,
      color: "bg-green-600",
    },
    {
      title: "Payroll",
      value: `₱${payroll.reduce((sum, item) => sum + item.netPay, 0).toLocaleString()}`,
      icon: <FaMoneyBillWave size={28} />,
      color: "bg-purple-600",
    },
    {
      title: "Leave Requests",
      value: leaveRequests.length,
      icon: <FaClipboardList size={28} />,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div key={card.title} className={`${card.color} rounded-xl p-6 text-white shadow`}>
          <div className="flex justify-between">
            <div>
              <p className="text-lg">{card.title}</p>
              <h2 className="mt-2 text-3xl font-bold">{card.value}</h2>
            </div>
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}