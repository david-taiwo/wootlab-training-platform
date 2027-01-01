"use client";

import { Bell, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 item-center justify-content border-b border-gray-200 bg-white px-8">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900">
          Facilitator Portal
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Digital Training Managemant Platform
        </p>
      </div>

      {/* Right side */}
      <div className="flex item-center gap-6">
        {/* Notification */}
        <button
          type="button"
          aria-label="Notification"
          className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Facilitator profile */}
        <button type="button" className="flex items-center gap3">
          <div className=""></div>
        </button>
      </div>
    </header>
  );
}
