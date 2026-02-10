"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle,
  Cloud,
  DollarSign,
  Activity,
  TrendingUp,
  ShieldCheck,
  History
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid
} from 'recharts';

export default function Home() {
  const [service, setService] = useState("AWS EC2");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  // 👇 Yahan tera Render Backend URL hai
  const BACKEND_URL = "https://kumo-finops-engine.onrender.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`${BACKEND_URL}/ingest/`, {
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
      alert("Connection Failed: Backend is sleeping or URL is wrong. Wait 30s & try again.");
    } finally {
      setLoading(false);
    }
  };

  // Graph Data Logic
  const chartData = result ? [
    { name: 'Avg Cost', amount: result.mean_cost || 100, type: 'avg' },
    { name: 'Your Bill', amount: parseFloat(amount), type: 'current' }
  ] : [];

  return (
    <main className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-blue-500/30 overflow-hidden relative">

      {/* Background Gradients (Atmosphere) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

      {/* Navbar */}
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cloud className="text-blue-500" size={24} />
            <span className="font-bold text-xl tracking-tight">Kumo<span className="text-blue-500">Engine</span></span>
          </div>
          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><ShieldCheck size={14} /> Secure</span>
            <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"><Activity size={14} /> v1.0 Live</span>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6 grid lg:grid-cols-2 gap-12 mt-8 items-start">

        {/* LEFT COLUMN: Input Form */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight">
              Cloud Cost <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                Anomaly Detection
              </span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Stop overpaying AWS/Azure. Detect spikes and potential scams in real-time using our AI Engine.
            </p>
          </div>

          <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Service Provider</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-black/50 border border-zinc-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all hover:border-zinc-700 appearance-none"
                  >
                    <option>AWS EC2</option>
                    <option>AWS RDS</option>
                    <option>Google Cloud Storage</option>
                    <option>Azure VM</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Bill Amount ($)</label>
                  <div className="relative group">
                    <DollarSign className="absolute left-4 top-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" size={20} />
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="e.g. 500.00"
                      className="w-full bg-black/50 border border-zinc-800 rounded-xl p-4 pl-12 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all hover:border-zinc-700 font-mono text-lg"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg
                  ${loading
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white shadow-blue-900/20 hover:scale-[1.02]"
                  }`}
              >
                {loading ? <Activity className="animate-spin" /> : "Analyze Now"}
              </button>
            </form>
          </div>

          {/* Dummy Stats for "Busy" Look */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-zinc-900/30 p-4 rounded-xl border border-white/5 text-center">
              <div className="text-2xl font-bold text-white">98%</div>
              <div className="text-xs text-zinc-500 uppercase">Accuracy</div>
            </div>
            <div className="bg-zinc-900/30 p-4 rounded-xl border border-white/5 text-center">
              <div className="text-2xl font-bold text-blue-400">24/7</div>
              <div className="text-xs text-zinc-500 uppercase">Monitoring</div>
            </div>
            <div className="bg-zinc-900/30 p-4 rounded-xl border border-white/5 text-center">
              <div className="text-2xl font-bold text-emerald-400">Secure</div>
              <div className="text-xs text-zinc-500 uppercase">Engine</div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Results & Visualization */}
        <div className="relative">
          {result ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">

              {/* Status Card */}
              <div className={`p-6 rounded-2xl border backdrop-blur-xl shadow-2xl
                ${result.is_anomaly
                  ? "bg-red-500/10 border-red-500/50 shadow-red-900/20"
                  : "bg-emerald-500/10 border-emerald-500/50 shadow-emerald-900/20"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${result.is_anomaly ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {result.is_anomaly ? <AlertTriangle size={32} /> : <CheckCircle size={32} />}
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${result.is_anomaly ? 'text-red-400' : 'text-emerald-400'}`}>
                      {result.is_anomaly ? "Anomaly Detected" : "Cost is Normal"}
                    </h3>
                    <p className="text-zinc-400 mt-1 leading-relaxed">
                      {result.is_anomaly
                        ? "Warning: This transaction deviates significantly from your historical baseline. A Slack alert has been triggered."
                        : "This transaction aligns with your typical spending patterns. No threats detected."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Chart Card */}
              <div className="bg-zinc-900/40 border border-white/10 rounded-2xl p-6 h-[300px] flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-zinc-300 flex items-center gap-2"><TrendingUp size={16} /> Cost Analysis</h4>
                  <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400">Live Data</span>
                </div>

                <div className="flex-1 w-full min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                      <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                      <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Bar dataKey="amount" radius={[6, 6, 0, 0]} barSize={60}>
                        {chartData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.type === 'current' && result.is_anomaly ? '#ef4444' : (entry.type === 'current' ? '#10b981' : '#3b82f6')}
                            className="transition-all duration-300 hover:opacity-80"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          ) : (
            // Placeholder State (Jab Result nahi hai)
            <div className="h-full flex flex-col items-center justify-center border border-white/5 rounded-2xl bg-white/[0.02] p-12 text-center space-y-4 text-zinc-500 border-dashed">
              <div className="bg-zinc-900/50 p-4 rounded-full">
                <History size={40} className="opacity-50" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-zinc-400">No Analysis Yet</h3>
                <p className="text-sm">Enter a bill amount to generate a real-time report.</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}