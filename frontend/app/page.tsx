"use client";
import { useState } from "react";
import Navbar from "./components/Navbar";
import StatisticsCard from "./components/StatisticsCard";
import BeneficiaryTable from "./components/BeneficiaryTable";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

export default function Home() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log({
      name: name,
      age: Number(age),
    });
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <Header />
      <Sidebar />
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        <h1 className="text-2xl font-bold text-gray-900">Wootlab Dashboard</h1>
        <Navbar />
        <p className="text-gray-500 mt-2">
          Overview of your digital traning programme
        </p>
        <div className="bg-blue-50 border-gray-200 rounded-xl p-6 mt-6">
          <p className="text-sm text-gray-500">Total Beneficiaries</p>

          <h2 className="text-3xl font-bold text-gray-900 mt-2">1,200</h2>
        </div>
        <div className="grid grid-col-1 md:grid-cols-2 gap-4 mt-6">
          <StatisticsCard
            title="Total Beneficiaries"
            value={1200}
            description="Accross all digital centers"
          />
          <StatisticsCard
            title="Active Facilitators"
            value={84}
            description="Currently assigned"
          />
        </div>
        <div>
          <input
            className="text-gray-900 border border-solid p-5 rounded-xl"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
          />
          <p className="text-gray-900">Your name is: {name}</p>
        </div>
        <div>
          <form onSubmit={handleSubmit}>
            <div>
              <label>Full Name</label>
              <input
                className="text-gray-900 border border-solid p-5 rounded-xl"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div>
              <label>Age</label>
              <input
                type="text"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
              />
            </div>
            <button type="submit">Register</button>
          </form>
        </div>
        <div className="text-gray-900">
          <BeneficiaryTable />
        </div>
      </div>
    </main>
  );
}
