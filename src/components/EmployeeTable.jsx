import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

export default function EmployeeTable({
  employees = [],
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6 overflow-x-auto">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left">Employee ID</th>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Department</th>
            <th className="px-4 py-3 text-left">Position</th>
            <th className="px-4 py-3 text-left">Salary</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3">{employee.employeeId}</td>

              <td className="px-4 py-3">
                {employee.firstName} {employee.lastName}
              </td>

              <td className="px-4 py-3">{employee.email}</td>

              <td className="px-4 py-3">{employee.department}</td>

              <td className="px-4 py-3">{employee.position}</td>

              <td className="px-4 py-3">
                ₱{Number(employee.salary).toLocaleString()}
              </td>

              <td className="px-4 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    employee.status === "Active"
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {employee.status}
                </span>
              </td>

              <td className="px-4 py-3">
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => onView(employee)}
                    className="text-slate-600 hover:text-slate-800"
                    title="View"
                  >
                    <FaEye />
                  </button>

                  <button
                    onClick={() => onEdit(employee)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => onDelete(employee.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td
                colSpan="8"
                className="text-center py-6 text-gray-500"
              >
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}