import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

export default function EmployeeTable({
  employees = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <table className="w-full">
      <tbody>
        {employees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.position}</td>

            <td>
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => onView(employee)}
                  className="text-green-600 hover:text-green-800"
                  title="View Profile"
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
      </tbody>
    </table>
  );
}