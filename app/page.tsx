"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, Cloud, DollarSign, Activity } from "lucide-react";

export default function Home() {
  const [service, setService] = useState("AWS EC2");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  //Live Backend URL
  const BACKEND_URL = "https://kumo-finops-engine.onrender.com"; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${BACKEND_URL}/ingest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: service,
          amount: parseFloat(amount),
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Connection Failed: The backend server is waking up. Please wait 30 seconds and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-4 font-sans">
      
      {/* Header */}
      <div className="text-center mb-10 space-y-2">
        <div className="flex items-center justify-center gap-2 text-blue-500 mb-4">
          <Cloud size={50} />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Kumo FinOps Engine
        </h1>
        <p className="text-zinc-400">Real-time Cloud Cost Anomaly Detection</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl shadow-blue-900/10">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Service Provider</label>
            <select 
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
            >
              <option>AWS EC2</option>
              <option>AWS RDS</option>
              <option>Google Cloud Storage</option>
              <option>Azure VM</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Cost Amount ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 text-zinc-500" size={18} />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 pl-10 text-white focus:ring-2 focus:ring-blue-500 outline-none transition"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2
              ${loading 
                ? "bg-zinc-700 cursor-not-allowed" 
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/20"
              }`}
          >
            {loading ? <Activity className="animate-spin" /> : "Analyze Cost"}
          </button>
        </form>

        {/* Result */}
        {result && (
          <div className={`mt-8 p-4 rounded-xl border animate-in fade-in slide-in-from-bottom-4
            ${result.is_anomaly 
              ? "bg-red-500/10 border-red-500/50 text-red-200" 
              : "bg-green-500/10 border-green-500/50 text-green-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              {result.is_anomaly ? <AlertTriangle className="text-red-500"/> : <CheckCircle className="text-green-500"/>}
              <h3 className="font-bold text-lg">
                {result.is_anomaly ? "ANOMALY DETECTED!" : "Cost is Normal"}
              </h3>
            </div>
            
            <div className="text-sm opacity-80 space-y-1 ml-9">
              <p>Service: <span className="font-mono">{result.service}</span></p>
              <p>Amount: <span className="font-mono">${result.amount}</span></p>
              <p>Status: <span className="font-mono">{result.is_anomaly ? "Review Required" : "Approved"}</span></p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}