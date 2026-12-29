"use client";

import { useState } from "react";

export default function JobPage() {
  const [done, setDone] = useState(false);
  const [job, setJob] = useState({ type: "Electrician", city: "", description: "", phone: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(job);
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Lucrarea a fost postată!</h2>
        <p>Meseriași din zona ta o vor vedea curând. Te contactăm pentru confirmare.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">Postează o lucrare</h1>
      <form onSubmit={submit} className="space-y-4">
        <select
          className="w-full border rounded-lg px-3 py-2"
          value={job.type}
          onChange={(e) => setJob({ ...job, type: e.target.value })}
        >
          <option>Electrician</option>
          <option>Instalator</option>
          <option>Handyman</option>
          <option>Zugrav</option>
          <option>Altele</option>
        </select>
        <input
          required
          placeholder="Oraș"
          className="w-full border rounded-lg px-3 py-2"
          value={job.city}
          onChange={(e) => setJob({ ...job, city: e.target.value })}
        />
        <textarea
          required
          rows={4}
          placeholder="Descrie lucrarea (ce trebuie făcut, urgență...)"
          className="w-full border rounded-lg px-3 py-2"
          value={job.description}
          onChange={(e) => setJob({ ...job, description: e.target.value })}
        />
        <input
          required
          placeholder="Telefon de contact"
          className="w-full border rounded-lg px-3 py-2"
          value={job.phone}
          onChange={(e) => setJob({ ...job, phone: e.target.value })}
        />
        <button type="submit" className="w-full bg-orange-600 text-white py-3 rounded-lg">
          Publică lucrarea
        </button>
      </form>
    </div>
  );
}
