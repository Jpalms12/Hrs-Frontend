import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaClipboardList,
  FaMoneyCheckAlt,
  FaFileAlt,
  FaUserPlus,
  FaCalendarCheck,
  FaUserTie,
  FaBars,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const menu = [
  {
    title: "Dashboard",
    icon: <FaTachometerAlt />,
    path: "/",
  },
  {
    title: "Employees",
    icon: <FaUsers />,
    path: "/employees",
  },
  {
    title: "Attendance",
    icon: <FaCalendarCheck />,
    path: "/attendance",
  },
  {
    title: "Leave",
    icon: <FaClipboardList />,
    path: "/leave",
  },
  {
    title: "Payroll",
    icon: <FaMoneyCheckAlt />,
    path: "/payroll",
  },
  {
    title: "Reports",
    icon: <FaFileAlt />,
    path: "/reports",
  },
  {
    title: "Recruitment",
    icon: <FaUserPlus />,
    path: "/recruitment",
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`shrink-0 bg-slate-900 text-white min-h-screen shadow-lg transition-[width] duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >

      <div className={`border-b border-slate-700 ${isCollapsed ? "p-4" : "p-6"}`}>

        <div className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"}`}>

          <FaUserTie size={isCollapsed ? 30 : 35} />

          {!isCollapsed && <div>
            <h1 className="text-xl font-bold">
              HR System
            </h1>

            <p className="text-sm text-gray-400">
              Admin Panel
            </p>
          </div>}

        </div>

      </div>

      <button
        type="button"
        onClick={() => setIsCollapsed((collapsed) => !collapsed)}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={`flex w-full items-center border-b border-slate-700 px-6 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white ${
          isCollapsed ? "justify-center px-0" : "justify-between"
        }`}
      >
        {!isCollapsed && <span className="text-sm">Navigation</span>}
        {isCollapsed ? <FaBars /> : <FaChevronLeft />}
      </button>

      <nav className="mt-5">

        {menu.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            title={isCollapsed ? item.title : undefined}
            className={({ isActive }) =>
              `flex items-center py-4 transition hover:bg-blue-600 ${
                isCollapsed ? "justify-center px-0" : "gap-4 px-6"
              } ${
                isActive ? "bg-blue-700" : ""
              }`
            }
          >
            {item.icon}
            {!isCollapsed && item.title}
          </NavLink>

        ))}

      </nav>

    </aside>
  );
}