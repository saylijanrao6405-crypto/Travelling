export default function AdminExpenses() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Expenses</h1>

      <table className="w-full bg-white/80 border rounded-xl">
        <thead className="bg-purple-100">
          <tr>
            <th className="p-3 text-left">User</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-3">Amit</td>
            <td className="p-3">Food</td>
            <td className="p-3">₹500</td>
            <td className="p-3">Today</td>
          </tr>
          <tr className="border-t">
            <td className="p-3">Neha</td>
            <td className="p-3">Travel</td>
            <td className="p-3">₹1200</td>
            <td className="p-3">Today</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}