'use client';

import { Users, Plane, IndianRupee, Activity } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Admin Dashboard
      </h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Card title="Total Users" value="120" icon={<Users size={22} />} />
        <Card title="Total Trips" value="18" icon={<Plane size={22} />} />
        <Card title="Total Expenses" value="₹45,000" icon={<IndianRupee size={22} />} />
        <Card title="Active Users" value="96" icon={<Activity size={22} />} />
      </div>

      {/* Users Table */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Users
        </h2>

        <div className="overflow-x-auto rounded-xl">
          <table className="w-full bg-white/80 backdrop-blur border border-white rounded-xl overflow-hidden">
            <thead className="bg-indigo-100">
              <tr>
                <th className="p-3 text-left text-sm font-medium">Name</th>
                <th className="p-3 text-left text-sm font-medium">Email</th>
                <th className="p-3 text-left text-sm font-medium">Role</th>
                <th className="p-3 text-left text-sm font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <UserRow name="Amit" email="amit@gmail.com" role="User" />
              <UserRow name="Neha" email="neha@gmail.com" role="User" />
              <UserRow name="Admin" email="admin@gmail.com" role="Admin" />
            </tbody>
          </table>
        </div>
      </section>

      {/* Expenses Table */}
      <section>
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Recent Expenses
        </h2>

        <div className="overflow-x-auto rounded-xl">
          <table className="w-full bg-white/80 backdrop-blur border border-white rounded-xl overflow-hidden">
            <thead className="bg-purple-100">
              <tr>
                <th className="p-3 text-left text-sm font-medium">User</th>
                <th className="p-3 text-left text-sm font-medium">Category</th>
                <th className="p-3 text-left text-sm font-medium">Amount</th>
                <th className="p-3 text-left text-sm font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              <ExpenseRow user="Amit" category="Food" amount="₹500" />
              <ExpenseRow user="Neha" category="Travel" amount="₹1,200" />
              <ExpenseRow user="Amit" category="Hotel" amount="₹2,500" />
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

/* ---------------- Reusable Components ---------------- */

function Card({ title, value, icon }) {
  return (
    <div className="bg-white/70 backdrop-blur p-5 rounded-2xl shadow-md border border-white hover:shadow-lg transition">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
      </div>
    </div>
  );
}

function UserRow({ name, email, role }) {
  return (
    <tr className="border-t hover:bg-gray-50">
      <td className="p-3 text-sm">{name}</td>
      <td className="p-3 text-sm">{email}</td>
      <td className="p-3 text-sm">{role}</td>
      <td className="p-3 text-sm text-green-600 font-medium">Active</td>
    </tr>
  );
}

function ExpenseRow({ user, category, amount }) {
  return (
    <tr className="border-t hover:bg-gray-50">
      <td className="p-3 text-sm">{user}</td>
      <td className="p-3 text-sm">{category}</td>
      <td className="p-3 text-sm">{amount}</td>
      <td className="p-3 text-sm">Today</td>
    </tr>
  );
}