"use client";

import { useState } from "react";

interface ToastItem {
  id: string;
  name: string;
  phone: string;
  bloodGroup: string;
  duration: number; // seconds
}

export default function ToastManager() {
  const [items, setItems] = useState<ToastItem[]>([
    { id: "n1", name: "John D.", phone: "+14085550123", bloodGroup: "A+", duration: 1800 },
  ]);

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Emergency Toasts</h3>
      <p className="text-xs text-gray-500">Create multiple notifications; set duration; delete when done.</p>

      <div className="mt-3 space-y-2">
        {items.map((t) => (
          <div key={t.id} className="border rounded-md p-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">{t.name}</p>
              <p className="text-xs text-gray-500">{t.phone} • {t.bloodGroup} • {Math.round(t.duration / 60)} mins</p>
            </div>
            <button className="px-3 py-1 rounded-md text-sm bg-gray-200" onClick={() => setItems(items.filter(i => i.id !== t.id))}>Delete</button>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <button className="px-3 py-2 rounded-md text-sm bg-red-600 text-white">Create Multiple (Demo)</button>
      </div>
    </div>
  );
}



