import Link from "next/link";
import {
  Users,
  BookOpenCheck,
  GraduationCap,
  Clock3,
  UserPlus,
  ClipboardCheck,
  FileText,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

const statistics = [
  {
    title: "Total Beneficiaries",
    value: "248",
    description: "Registered at this centre",
    icon: Users,
  },
  {
    title: "Week 1 Completed",
    value: "186",
    description: "75% of beneficiaries",
    icon: BookOpenCheck,
  },
  {
    title: "Week 2 Completed",
    value: "142",
    description: "57% of beneficiaries",
    icon: GraduationCap,
  },
  {
    title: "Training in Progress",
    value: "62",
    description: "Currently undergoing training",
    icon: Clock3,
  },
];

const recentBeneficiaries = [
  {
    id: 1,
    name: "Emmanuel Akanni",
    age: 24,
    date: "02 Jan 2027",
    status: "Week 1",
  },
  {
    id: 2,
    name: "Grace Adeyemi",
    age: 29,
    date: "01 Jan 2027",
    status: "Week 2",
  },
  {
    id: 3,
    name: "Daniel Okafor",
    age: 21,
    date: "01 Jan 2027",
    status: "Completed",
  },
  {
    id: 4,
    name: "Mary Johnson",
    age: 32,
    date: "31 Dec 2026",
    status: "Week 1",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, Facilitator A
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Here's an overview of your Digital Centre's training activities.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CalendarDays size={18} />
          <span>January 2027</span>
        </div>
      </section>

      {/* Statistics cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((statistic) => {
          const Icon = statistic.icon;

          return (
            <div
              key={statistic.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {statistic.title}
                </p>

                <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-gray-900">
                {statistic.value}
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                {statistic.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Training progress and quick actions */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Training progress */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Training Progress
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Overview of beneficiary training completion.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-7">
            {/* Week 1 */}
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Week 1 Completed
                </span>
                <span className="font-semibold text-gray-900">186 / 248</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{ width: "75%" }}
                />
              </div>
            </div>

            {/* Week 2 */}
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Week 2 Completed
                </span>
                <span className="font-semibold text-gray-900">142 / 248</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: "57.3%" }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-lg bg-blue-50 p-4">
            <p className="text-sm font-medium text-blue-900">
              Training programme
            </p>

            <p className="mt-1 text-xs text-blue-700">
              Beneficiaries progress from Week 1 to Week 2. Week 2 completion is
              recorded only after Week 1.
            </p>
          </div>
        </div>

        {/* Quick actions */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>

          <p className="mt-1 text-sm text-gray-500">
            Common tasks for your centre.
          </p>

          <div className="mt-6 space-y-3">
            <Link
              href="/beneficiaries"
              className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex items-center gap-3">
                <UserPlus className="text-blue-600" size={20} />
                <span className="text-sm font-medium text-gray-700">
                  Add Beneficiary
                </span>
              </div>
              <ArrowUpRight size={17} className="text-gray-400" />
            </Link>

            <Link
              href="/training"
              className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex items-center gap-3">
                <ClipboardCheck className="text-blue-600" size={20} />
                <span className="text-sm font-medium text-gray-700">
                  Record Training
                </span>
              </div>
              <ArrowUpRight size={17} className="text-gray-400" />
            </Link>

            <Link
              href="/reports"
              className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="text-blue-600" size={20} />
                <span className="text-sm font-medium text-gray-700">
                  Submit Report
                </span>
              </div>
              <ArrowUpRight size={17} className="text-gray-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recent beneficiaries */}
      <section className="rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Beneficiaries
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Recently registered beneficiaries at your centre.
            </p>
          </div>

          <Link
            href="/beneficiaries"
            className="text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            View all beneficiaries →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Beneficiary</th>
                <th className="px-6 py-4 font-medium">Age</th>
                <th className="px-6 py-4 font-medium">Date Registered</th>
                <th className="px-6 py-4 font-medium">Training Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentBeneficiaries.map((beneficiary) => (
                <tr key={beneficiary.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {beneficiary.name}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{beneficiary.age}</td>

                  <td className="px-6 py-4 text-gray-600">
                    {beneficiary.date}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {beneficiary.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
