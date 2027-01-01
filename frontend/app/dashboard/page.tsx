import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto text-gray-900">
        <h1 className="text-2xl font-bold">Wootlab Dashboard</h1>
        <Navbar />

        <p className="text-sm text-gray-500">
          Welcome to wootlab Training Management platform
        </p>

        <ul className="text-sm text-gray-500">
          <li>View Beneficiaries</li>
          <li>Manage Beneficiaries</li>
        </ul>
      </div>
    </main>
  );
}
