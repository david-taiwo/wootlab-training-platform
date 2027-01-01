import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function FacilitatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Main content area */}
        <Header />
        {/* Page content */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
