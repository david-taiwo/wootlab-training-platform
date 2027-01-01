import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="text-gray-500 flex gap-4">
      <Link href="/">Home</Link>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/facilitators">Facilitators</Link>
      <Link href="/dashboard/beneficiaries">Beneficiaries</Link>
    </nav>
  );
}
