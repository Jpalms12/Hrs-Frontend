import { useEffect, useState } from "react";

export default function EmployeeModal({
  show,
  onClose,
  onSave,
  employee,
}) {
  const emptyEmployee = {
    employeeId: "",
    firstName: "",
    lastName: "",
    gender: "Male",
    birthday: "",
    address: "",
    phone: "",
    email: "",
    department: "",
    position: "",
    dateHired: "",
    salary: "",
    status: "Active",
    photo: "",
  };

  const [form, setForm] = useState(emptyEmployee);

  useEffect(() => {
    if (employee) {
      setForm(employee);
    } else {
      setForm({
        ...emptyEmployee,
        employeeId:
          "EMP-" +
          Math.floor(1000 + Math.random() * 9000),
      });
    }
  }, [employee]);

  if (!show) return null;

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function submit(e) {
    e.preventDefault();

    onSave({
      ...form,
      id: employee ? employee.id : Date.now(),
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white w-[900px] rounded-xl shadow-xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          {employee ? "Edit Employee" : "Add Employee"}
        </h2>

        <form
          onSubmit={submit}
          className="space-y-6"
        >

          {/* Personal */}

          <div>

            <h3 className="font-semibold text-lg mb-3">
              Personal Information
            </h3>

            <div className="grid md:grid-cols-3 gap-4">

              <input
                name="employeeId"
                value={form.employeeId}
                readOnly
                className="border rounded p-2 bg-gray-100"
              />

              <input
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className="border rounded p-2"
              />

              <input
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className="border rounded p-2"
              />

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="border rounded p-2"
              >
                <option>Male</option>
                <option>Female</option>
              </select>

              <input
                type="date"
                name="birthday"
                value={form.birthday}
                onChange={handleChange}
                className="border rounded p-2"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="border rounded p-2"
              />

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-semibold text-lg mb-3">
              Contact Information
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="border rounded p-2"
              />

              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                className="border rounded p-2"
              />

            </div>

          </div>

          {/* Employment */}

          <div>

            <h3 className="font-semibold text-lg mb-3">
              Employment Information
            </h3>

            <div className="grid md:grid-cols-3 gap-4">

              <input
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="Department"
                className="border rounded p-2"
              />

              <input
                name="position"
                value={form.position}
                onChange={handleChange}
                placeholder="Position"
                className="border rounded p-2"
              />

              <input
                type="date"
                name="dateHired"
                value={form.dateHired}
                onChange={handleChange}
                className="border rounded p-2"
              />

              <input
                type="number"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="Salary"
                className="border rounded p-2"
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border rounded p-2"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

            </div>

          </div>

          <div className="flex justify-end gap-3">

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
              Save Employee
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}