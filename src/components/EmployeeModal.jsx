import { useState, useEffect } from "react";

export default function EmployeeModal({
  show,
  onClose,
  onSave,
  employee,
}) {
  const [form, setForm] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    gender: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    salary: "",
    status: "Active",
  });

  useEffect(() => {
    if (employee) {
      setForm(employee);
    } else {
      setForm({
        employeeId: `EMP-${Date.now().toString().slice(-6)}`,
        firstName: "",
        lastName: "",
        gender: "",
        email: "",
        phone: "",
        department: "",
        position: "",
        salary: "",
        status: "Active",
      });
    }
  }, [employee]);

  if (!show) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave(employee ? { ...form, id: employee.id } : form);

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

      <div className="bg-white w-[650px] rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          {employee ? "Edit Employee" : "Add Employee"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >

          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="First Name"
            required
          />

          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Last Name"
            required
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Email"
            required
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Phone"
            required
          />

          <input
            name="department"
            value={form.department}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Department"
            required
          />

          <input
            name="position"
            value={form.position}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Position"
            required
          />

          <input
            type="number"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className="border p-2 rounded"
            placeholder="Salary"
            required
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <div className="col-span-2 flex justify-end gap-3 mt-5">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-5 py-2 rounded"
            >
              Cancel
            </button>

            <button
              className="bg-blue-600 text-white px-5 py-2 rounded"
            >
              Save
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}