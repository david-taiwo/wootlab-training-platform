"use client"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-screen">        
      <h1 className="text-3xl font-bold">Welcome to wootlab</h1>
      <p className="text-gray-400">Digital Training Management Platform</p>
      <button onClick={() => alert("Welcome to wootlab")} className="bg-blue-600 rounded-lg p-5 text-white">Get Started</button>
    </div>
  );
}
