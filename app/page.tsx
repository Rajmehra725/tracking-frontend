"use client";

import { useState } from "react";

type HistoryItem = {
  status: string;
  location: string;
};

type Product = {
  name: string;
  quantity: number;
};

type TrackingData = {
  trackingId: string;
  status: string;
  currentLocation: string;
  products: Product[];
  history: HistoryItem[];
};

export default function TrackingApp() {
  const [mode, setMode] = useState<"user" | "admin">("user");
  const [trackingId, setTrackingId] = useState("");
  const [products, setProducts] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [data, setData] = useState<any>(null);

  const BASE = "https://tracking-backend-25x5.onrender.com/api/container";

  // 🚀 CREATE + AUTO TRACK
  const createContainer = async () => {
    const res = await fetch(`${BASE}/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        products: [{ name: products, quantity: 1 }],
      }),
    });

    const result = await res.json();

    setTrackingId(result.trackingId);
    trackOrder(result.trackingId); // 🔥 auto track
  };

  const trackOrder = async (id?: string) => {
    const res = await fetch(`${BASE}/track/${id || trackingId}`);
    const result = await res.json();
    setData(result);
  };

  const loadAll = async () => {
    const res = await fetch(`${BASE}/all`);
    const result = await res.json();
    setData({ list: result });
  };

  const updateLocation = async () => {
    await fetch(`${BASE}/update/${trackingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location, status }),
    });
    trackOrder(); // refresh
  };

  const bulkUpdate = async () => {
    await fetch(`${BASE}/bulk-update`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location, status }),
    });
    alert("All Updated 🚚");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-5">

        {/* HEADER */}
        <h1 className="text-xl font-bold text-center mb-4">
          📦  TRACKING  System
        </h1>

        {/* TOGGLE */}
        <div className="flex mb-5">
          <button
            onClick={() => setMode("user")}
            className={`flex-1 p-2 ${mode === "user" ? "bg-black text-white" : "bg-gray-200"} rounded-l`}
          >
            User
          </button>
          <button
            onClick={() => setMode("admin")}
            className={`flex-1 p-2 ${mode === "admin" ? "bg-black text-white" : "bg-gray-200"} rounded-r`}
          >
            Admin
          </button>
        </div>

        {/* USER */}
        {mode === "user" && (
          <>
            <input
              className="w-full border p-2 rounded mb-3"
              placeholder="Product Name"
              value={products}
              onChange={(e) => setProducts(e.target.value)}
            />

            <button
              onClick={createContainer}
              className="w-full bg-green-600 text-white p-2 rounded mb-4"
            >
              Generate & Track
            </button>

            <input
              className="w-full border p-2 rounded mb-3"
              placeholder="Tracking ID"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />

            <button
              onClick={() => trackOrder()}
              className="w-full bg-black text-white p-2 rounded"
            >
              Track
            </button>

            {/* RESULT */}
            {data && (
              <div className="mt-5">

                {/* PRODUCT */}
                <div className="bg-gray-50 p-3 rounded mb-3">
                  <p className="font-semibold">📦 Products</p>
                  {data.products?.map((p: Product, i: number) => (
                    <p key={i} className="text-sm">{p.name}</p>
                  ))}
                </div>

                {/* STATUS */}
                <div className="bg-green-50 border border-green-400 p-3 rounded mb-4">
                  <p className="font-semibold">{data.status}</p>
                  <p className="text-sm">{data.currentLocation}</p>
                </div>

                {/* TIMELINE */}
                <div className="relative border-l-2 ml-3">
                  {data.history?.slice().reverse().map((h: any, i: number) => {
                    const latest = i === 0;

                    return (
                      <div key={i} className="mb-5 ml-4">
                        <div className={`absolute -left-[9px] w-4 h-4 rounded-full ${latest ? "bg-green-600" : "bg-gray-400"}`} />

                        <div className={`p-3 rounded shadow ${latest ? "bg-green-50" : "bg-gray-50"}`}>
                          <p>{h.status}</p>
                          <p className="text-xs text-gray-500">{h.location}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}
          </>
        )}

        {/* ADMIN */}
        {mode === "admin" && (
          <>
            <button
              onClick={loadAll}
              className="w-full bg-black text-white p-2 rounded mb-3"
            >
              Load All
            </button>

            {data?.list && (
              <div className="max-h-40 overflow-y-auto mb-3 border rounded">
                {data.list.map((item: any, i: number) => (
                  <div
                    key={i}
                    onClick={() => setTrackingId(item.trackingId)}
                    className="p-2 border-b cursor-pointer hover:bg-gray-100"
                  >
                    <p className="font-semibold">{item.trackingId}</p>
                    <p className="text-xs">{item.products?.[0]?.name}</p>
                    <p className="text-xs text-gray-500">
                      {item.currentLocation} • {item.status}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <input
              className="w-full border p-2 rounded mb-2"
              placeholder="Tracking ID"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
            />

            <input
              className="w-full border p-2 rounded mb-2"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <input
              className="w-full border p-2 rounded mb-3"
              placeholder="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />

            <button
              onClick={updateLocation}
              className="w-full bg-yellow-500 text-white p-2 rounded mb-2"
            >
              Update
            </button>

            <button
              onClick={bulkUpdate}
              className="w-full bg-purple-600 text-white p-2 rounded"
            >
              Bulk Update
            </button>
          </>
        )}
      </div>
    </div>
  );
}