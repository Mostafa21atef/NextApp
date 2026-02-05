"use client";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const userName = typeof window !== "undefined" ? localStorage.getItem("userName") : "";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-yellow-400 to-orange-500">
      <h1 className="text-4xl font-bold text-white mb-6">
        Welcome, {userName || "Guest"}!
      </h1>

      <button
        onClick={() => router.push("/home")}
        className="bg-white text-orange-500 font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-orange-50 transition-all"
      >
        Go to Home Page
      </button>
    </div>
  );
}
