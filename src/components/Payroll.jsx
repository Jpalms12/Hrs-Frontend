const payroll = [
  {
    employee: "John Doe",
    salary: "$2,500",
    bonus: "$300",
    deduction: "$120",
    net: "$2,680",
  },
  {
    employee: "Jane Smith",
    salary: "$2,300",
    bonus: "$150",
    deduction: "$90",
    net: "$2,360",
  },
  {
    employee: "Michael Cruz",
    salary: "$2,800",
    bonus: "$450",
    deduction: "$200",
    net: "$3,050",
  },
];

export default function Payroll() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-5">
        Payroll Summary
      </h2>

      <table>

        <thead className="bg-gray-100">

          <tr>

            <th>Employee</th>
            <th>Salary</th>
            <th>Bonus</th>
            <th>Deduction</th>
            <th>Net Salary</th>

          </tr>

        </thead>

        <tbody>

          {payroll.map((item, index) => (

            <tr key={index} className="border-b hover:bg-gray-50">

              <td>{item.employee}</td>

              <td>{item.salary}</td>

              <td>{item.bonus}</td>

              <td>{item.deduction}</td>

              <td className="font-bold text-green-600">
                {item.net}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}