"use client";

import { useState } from "react";

export default function TrackingApp() {
  const [trackingId, setTrackingId] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const API =
    "https://opensheet.elk.sh/1FSmOs1HfqFjZSjYbSFukveeUkRU37u0i7loISY6QKgY/Sheet1";

  // 🔥 Safe getter (handles all column issues)
  const getValue = (obj: any, key: string) => {
    const foundKey = Object.keys(obj).find(
      (k) => k.trim().toLowerCase() === key.toLowerCase()
    );
    return foundKey ? obj[foundKey] : "";
  };

  const trackOrder = async () => {
    if (!trackingId) return alert("Enter LR Number");

    setLoading(true);

    try {
      const res = await fetch(API);
      const all = await res.json();

      const filtered = all.filter((item: any) =>
        getValue(item, "LR_No")
          ?.toLowerCase()
          .includes(trackingId.toLowerCase())
      );

      if (filtered.length === 0) {
        setLoading(false);
        alert("❌ LR Number Not Found");
        return;
      }

      const latest = filtered[filtered.length - 1];

      setData({
        product: getValue(latest, "Product") || "N/A",
        status: getValue(latest, "Status") || "N/A",
        location: getValue(latest, "Location") || "Not Available",
        history: filtered,
      });

    } catch (err) {
      alert("Error loading data ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6">

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-5">
          🚛 Lorry Tracking System
        </h1>

        {/* INPUT */}
        <input
          className="w-full border p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="Enter LR Number"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
        />

        <button
          onClick={trackOrder}
          className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          {loading ? "Tracking..." : "Track Shipment"}
        </button>

        {/* RESULT */}
        {data && (
          <div className="mt-6">

            {/* PRODUCT */}
            <div className="border rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-500">📦 Product</p>
              <p className="font-semibold text-gray-800 text-lg">
                {data.product}
              </p>
            </div>

            {/* STATUS + LOCATION */}
            <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded mb-5">
              <p className="text-lg font-bold text-green-700">
                {data.status}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                📍 Current Location:
              </p>

              <p className="font-semibold text-gray-800">
                {data.location}
              </p>
            </div>

            {/* TIMELINE */}
            <div>
              <p className="font-semibold mb-3 text-gray-700">
                Shipment History
              </p>

              <div className="relative border-l-2 border-gray-300 ml-3">

                {data.history
                  .slice()
                  .reverse()
                  .map((item: any, i: number) => {
                    const latest = i === 0;

                    return (
                      <div key={i} className="ml-4 mb-6">

                        <div
                          className={`absolute -left-[9px] w-4 h-4 rounded-full ${
                            latest ? "bg-green-600" : "bg-gray-400"
                          }`}
                        />

                        <div className="bg-gray-50 p-3 rounded shadow-sm hover:shadow-md transition">

                          <p className="font-semibold text-gray-800">
                            {getValue(item, "Status")}
                          </p>

                          <p className="text-sm text-gray-600">
                            📍 {getValue(item, "Location") || "N/A"}
                          </p>

                          <p className="text-xs text-gray-400">
                            {getValue(item, "Date")}
                          </p>

                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}