import Navbar from "../../components/Navbar";
export default function Beneficiaries() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto text-gray-900 text">
        <h1 className="text-2xl font-bold">Wootlab Beneficiaries</h1>
        <Navbar />
        <p className="text-sm text-gray-500">
          Welcome to the beneficiary platform
        </p>
      </div>
    </main>
  );
}
