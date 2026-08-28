import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Payroll() {
  const [payroll, setPayroll] = useState([]);

  useEffect(() => {
    api.payroll().then(setPayroll).catch((error) => console.error(error));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payroll</h1>
        <p className="text-gray-500">Process and review monthly salary payouts.</p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <table className="min-w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left">Employee</th>
              <th className="px-4 py-3 text-left">Month</th>
              <th className="px-4 py-3 text-left">Net Pay</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map((entry) => (
              <tr key={entry.id} className="border-b">
                <td className="px-4 py-3">{entry.employeeName}</td>
                <td className="px-4 py-3">{entry.month}</td>
                <td className="px-4 py-3">₱{entry.netPay.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-sm text-white ${entry.status === "Processed" ? "bg-green-600" : "bg-slate-600"}`}>
                    {entry.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}