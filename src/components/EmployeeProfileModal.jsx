export default function EmployeeProfileModal({
  show,
  employee,
  onClose,
}) {
  if (!show || !employee) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[700px] rounded-xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-blue-600 text-white p-6 flex items-center gap-5">

          <img
            src={
              employee.photo ||
              `https://ui-avatars.com/api/?name=${employee.firstName}+${employee.lastName}&background=2563eb&color=fff`
            }
            alt="Employee"
            className="w-24 h-24 rounded-full border-4 border-white"
          />

          <div>
            <h2 className="text-3xl font-bold">
              {employee.firstName} {employee.lastName}
            </h2>

            <p className="text-blue-100">
              {employee.position}
            </p>

            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${
                employee.status === "Active"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >
              {employee.status}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-2 gap-6 p-6">

          <div>
            <h3 className="font-semibold text-gray-600">
              Email
            </h3>
            <p>{employee.email}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-600">
              Phone
            </h3>
            <p>{employee.phone}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-600">
              Department
            </h3>
            <p>{employee.department}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-600">
              Salary
            </h3>
            <p>
              ${Number(employee.salary).toLocaleString()}
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end border-t p-5">

          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  );
}