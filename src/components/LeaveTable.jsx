const leave = [
  {
    employee: "John Doe",
    type: "Vacation Leave",
    days: 5,
    status: "Pending",
  },
  {
    employee: "Jane Smith",
    type: "Sick Leave",
    days: 2,
    status: "Approved",
  },
  {
    employee: "Michael Cruz",
    type: "Emergency Leave",
    days: 1,
    status: "Rejected",
  },
];

export default function LeaveTable() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">
        Leave Requests
      </h2>

      <table>

        <thead className="bg-gray-100">

          <tr>

            <th>Employee</th>
            <th>Leave Type</th>
            <th>Days</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {leave.map((item, index) => (

            <tr key={index} className="border-b">

              <td>{item.employee}</td>

              <td>{item.type}</td>

              <td>{item.days}</td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    item.status === "Approved"
                      ? "bg-green-600"
                      : item.status === "Rejected"
                      ? "bg-red-600"
                      : "bg-yellow-500"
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