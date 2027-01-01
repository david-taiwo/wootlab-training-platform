"use client";

import { Bell, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 w-full items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
      {/* Page heading */}
      <div>
        <h1 className="text-base font-semibold text-gray-900 sm:text-lg lg:text-xl">
          Wootlab Training Management Platform
        </h1>

        {/* <p className="mt-1 text-sm text-gray-500">
          Digital Training Managemant Platform
        </p> */}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 sm:gap-6">
        {/* Notification */}
        <button
          type="button"
          aria-label="Notification"
          className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={27} />
          <span className="absolute right-2 top-1 h-3 w-3 rounded-full bg-blue-700" />
        </button>

        {/* Facilitator profile */}
        <button type="button" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 font-semibold text-gray-200">
            FA
          </div>

          <div className="text-left">
            <p className="text-sm font-semibold text-gray-900">Facilitator A</p>
            <p className="text-sm text-gray-500">Digital Centre: LG 0836</p>
          </div>

          <ChevronDown size={16} className="text-gray-500" />
        </button>
      </div>
    </header>
  );
}
