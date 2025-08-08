"use client";

import { useState } from "react";
import { bloodGroups } from "@/lib/mockData";

export default function ReceiverRequestForm() {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState({
    bloodGroup: "O+",
    urgency: "Emergency",
    location: "Your Location",
    details: "",
    files: [] as File[],
  });

  const next = () => setStep((s) => Math.min(4, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Create Blood Request</h3>
      <p className="text-sm text-gray-500">Multi-step form (demo only)</p>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
        <span className={`px-2 py-1 rounded ${step >= 1 ? "bg-red-100 text-red-700" : "bg-gray-100"}`}>Blood Type</span>
        <span className={`px-2 py-1 rounded ${step >= 2 ? "bg-red-100 text-red-700" : "bg-gray-100"}`}>Urgency</span>
        <span className={`px-2 py-1 rounded ${step >= 3 ? "bg-red-100 text-red-700" : "bg-gray-100"}`}>Location</span>
        <span className={`px-2 py-1 rounded ${step >= 4 ? "bg-red-100 text-red-700" : "bg-gray-100"}`}>Medical Details</span>
      </div>

      <div className="mt-4 space-y-4">
        {step === 1 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Blood Group</label>
            <select
              className="mt-1 w-full rounded-md border-gray-300"
              value={form.bloodGroup}
              onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}
            >
              {bloodGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Urgency</label>
            <div className="mt-2 flex gap-2">
              {["Emergency", "Planned"].map((u) => (
                <button
                  key={u}
                  className={`px-3 py-2 rounded-md text-sm border ${
                    form.urgency === u ? "bg-red-600 text-white border-red-600" : "bg-white text-gray-700"
                  }`}
                  onClick={() => setForm({ ...form, urgency: u })}
                  type="button"
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <input
              className="mt-1 w-full rounded-md border-gray-300"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Medical Details</label>
              <textarea
                className="mt-1 w-full rounded-md border-gray-300"
                rows={4}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Upload Medical Records (UI only)</label>
              <input type="file" multiple className="mt-1" onChange={() => {}} />
            </div>
          </div>
        )}

        <div className="flex justify-between pt-2">
          <button className="px-3 py-2 rounded-md text-sm border" onClick={back} type="button">
            Back
          </button>
          {step < 4 ? (
            <button className="px-3 py-2 rounded-md text-sm bg-red-600 text-white" onClick={next} type="button">
              Next
            </button>
          ) : (
            <button className="px-3 py-2 rounded-md text-sm bg-red-600 text-white" type="button">
              Submit Request (Demo)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}



