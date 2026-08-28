const attendance = [
  {
    employee: "John Doe",
    timeIn: "8:00 AM",
    timeOut: "5:00 PM",
    status: "Present",
  },
  {
    employee: "Jane Smith",
    timeIn: "8:10 AM",
    timeOut: "5:05 PM",
    status: "Late",
  },
  {
    employee: "Michael Cruz",
    timeIn: "-",
    timeOut: "-",
    status: "Absent",
  },
];

export default function Attendance() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">
        Attendance
      </h2>

      <table>

        <thead className="bg-gray-100">

          <tr>

            <th>Employee</th>
            <th>Time In</th>
            <th>Time Out</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {attendance.map((item, index) => (

            <tr key={index} className="border-b">

              <td>{item.employee}</td>

              <td>{item.timeIn}</td>

              <td>{item.timeOut}</td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    item.status === "Present"
                      ? "bg-green-600"
                      : item.status === "Late"
                      ? "bg-yellow-500"
                      : "bg-red-600"
                  }`}
                >
                  {item.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}