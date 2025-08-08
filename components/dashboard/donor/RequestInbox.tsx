"use client";

import { useState } from "react";

interface RequestItem {
  id: string;
  name: string;
  bloodGroup: string;
  urgency: "Emergency" | "Planned";
  message?: string;
}

const mockRequests: RequestItem[] = [
  { id: "r1", name: "Anna Patel", bloodGroup: "O+", urgency: "Emergency", message: "Need O+ within 24h" },
  { id: "r2", name: "Rahul Verma", bloodGroup: "O+", urgency: "Planned", message: "Surgery scheduled next week" },
];

export default function RequestInbox() {
  const [items, setItems] = useState<RequestItem[]>(mockRequests);

  const respond = (id: string, action: "accept" | "decline") => {
    setItems((list) => list.filter((x) => x.id !== id));
  };

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Patient Requests</h3>
      <div className="mt-4 space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500">No pending requests.</p>
        ) : (
          items.map((r) => (
            <div key={r.id} className="rounded-md border p-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-gray-800">{r.name}</p>
                <p className="text-xs text-gray-500">{r.message}</p>
                <div className="mt-1 space-x-2">
                  <span className="inline-block rounded-full bg-red-100 text-red-700 text-xs px-2 py-0.5">{r.bloodGroup}</span>
                  <span className="inline-block rounded-full bg-gray-100 text-gray-700 text-xs px-2 py-0.5">{r.urgency}</span>
                </div>
              </div>
              <div className="shrink-0 space-x-2">
                <button onClick={() => respond(r.id, "accept")} className="rounded-md bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1">Accept</button>
                <button onClick={() => respond(r.id, "decline")} className="rounded-md bg-gray-200 text-gray-700 text-xs px-3 py-1">Decline</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



