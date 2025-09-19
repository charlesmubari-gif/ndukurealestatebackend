import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">Nduku Admin</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/" className="hover:text-yellow-400">Dashboard</Link>
        <Link to="/properties" className="hover:text-yellow-400">Properties</Link>
        <Link to="/leads" className="hover:text-yellow-400">Leads</Link>
        <Link to="/login" className="hover:text-yellow-400 mt-auto">Logout</Link>
      </nav>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">Active Properties: 12</div>
        <div className="bg-white p-4 rounded-lg shadow">New Leads: 5</div>
        <div className="bg-white p-4 rounded-lg shadow">Agents: 3</div>
      </div>
    </div>
  );
}

function Properties() {
  const properties = [
    { id: 1, name: "Kileleshwa Apartment", status: "For Rent", price: "KES 90,000" },
    { id: 2, name: "Karen Mansion", status: "For Sale", price: "KES 85M" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Properties</h1>
      <table className="w-full bg-white rounded-lg shadow">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Status</th>
            <th className="p-2">Price</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((p) => (
            <tr key={p.id} className="border-b">
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.status}</td>
              <td className="p-2">{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Leads() {
  const leads = [
    { id: 1, name: "John Doe", inquiry: "Interested in Kileleshwa Apartment" },
    { id: 2, name: "Mary Wanjiku", inquiry: "Asking about Karen Mansion" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>
      <table className="w-full bg-white rounded-lg shadow">
        <thead>
          <tr className="text-left border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Inquiry</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => (
            <tr key={l.id} className="border-b">
              <td className="p-2">{l.name}</td>
              <td className="p-2">{l.inquiry}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Login({ setAuth }) {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-xl font-bold mb-6">Login</h1>
        <button
          onClick={() => setAuth(true)}
          className="bg-yellow-500 text-white px-4 py-2 rounded w-full"
        >
          Login (Demo)
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [isAuth, setAuth] = useState(false);

  return (
    <Router>
      {isAuth ? (
        <div className="flex">
          <Sidebar />
          <div className="flex-1 bg-gray-100 min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/leads" element={<Leads />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login setAuth={setAuth} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
}