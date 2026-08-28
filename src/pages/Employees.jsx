import { useState, useEffect, useMemo } from "react";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeModal from "../components/EmployeeModal";
import EmployeeProfileModal from "../components/EmployeeProfileModal";
import { api } from "../lib/api";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [showProfile, setShowProfile] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  
  const viewEmployee = (employee) => {
  setSelectedProfile(employee);
  setShowProfile(true);
  };

  useEffect(() => { api.employees().then(setEmployees).catch((loadError) => setError(loadError.message)); }, []);

  const saveEmployee = (employee) => {
    api.saveEmployee(employee).then((savedEmployee) => {
      setEmployees((current) => employee.id ? current.map((entry) => entry.id === employee.id ? savedEmployee : entry) : [...current, savedEmployee]);
      setSelectedEmployee(null);
      setShowModal(false);
    }).catch((saveError) => setError(saveError.message));
  };

  const editEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowModal(true);
  };

  const deleteEmployee = (id) => {
    if (window.confirm("Delete this employee?")) {
      api.deleteEmployee(id).then(() => setEmployees((current) => current.filter((employee) => employee.id !== id))).catch((deleteError) => setError(deleteError.message));
    }
  };

  const filteredEmployees = useMemo(() => {
    let data = [...employees];

    if (search) {
      data = data.filter((employee) =>
        `${employee.firstName} ${employee.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (department !== "All") {
      data = data.filter(
        (employee) => employee.department === department
      );
    }

    if (status !== "All") {
      data = data.filter(
        (employee) => employee.status === status
      );
    }

    switch (sortBy) {
      case "salary":
        data.sort((a, b) => b.salary - a.salary);
        break;

      case "department":
        data.sort((a, b) =>
          a.department.localeCompare(b.department)
        );
        break;

      default:
        data.sort((a, b) =>
          `${a.firstName} ${a.lastName}`.localeCompare(
            `${b.firstName} ${b.lastName}`
          )
        );
    }

    return data;
  }, [employees, search, department, status, sortBy]);

  const departments = [
    "All",
    ...new Set(employees.map((e) => e.department)),
  ];

  const currentEmployees = filteredEmployees;

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Employee Management
          </h1>

          <p className="text-gray-500">
            Total Employees: {filteredEmployees.length}
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedEmployee(null);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Employee
        </button>

      </div>

      {error && <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</p>}

      <div className="bg-white rounded-xl shadow p-5">

        <div className="grid md:grid-cols-4 gap-4">

          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg p-3"
          />

          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
            className="border rounded-lg p-3"
          >
            {departments.map((dept) => (
              <option key={dept}>{dept}</option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border rounded-lg p-3"
          >
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="border rounded-lg p-3"
          >
            <option value="name">
              Sort by Name
            </option>

            <option value="department">
              Sort by Department
            </option>

            <option value="salary">
              Sort by Salary
            </option>
          </select>

        </div>

      </div>

      <EmployeeTable
        employees={currentEmployees}
        onEdit={editEmployee}
        onDelete={deleteEmployee}
        onView={viewEmployee}
      />

      <EmployeeModal
        show={showModal}
        employee={selectedEmployee}
        onClose={() => {
          setShowModal(false);
          setSelectedEmployee(null);
        }}
        onSave={saveEmployee}
      />

      <EmployeeProfileModal
        show={showProfile}
        employee={selectedProfile}
        onClose={() => {
          setShowProfile(false);
          setSelectedProfile(null);
        }}
      />

    </div>
  );
}