"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard, Users, DollarSign, Settings, Zap, Shield,
  TrendingUp, ArrowUpRight, BarChart3, Globe, Server, AlertCircle
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: "Jan", mrr: 180000, clients: 42 },
  { month: "Feb", mrr: 240000, clients: 58 },
  { month: "Mar", mrr: 320000, clients: 78 },
  { month: "Apr", mrr: 420000, clients: 96 },
  { month: "May", mrr: 580000, clients: 124 },
];

const clients = [
  { name: "EduPro Institute", plan: "Agency", mrr: "₹29,999", status: "active", joined: "Jan 12", messages: "48K" },
  { name: "TechCorp Solutions", plan: "Growth", mrr: "₹12,999", status: "active", joined: "Feb 8", messages: "32K" },
  { name: "Wellness Studio", plan: "Starter", mrr: "₹4,999", status: "active", joined: "Mar 3", messages: "8K" },
  { name: "Real Estate Pro", plan: "Growth", mrr: "₹12,999", status: "trial", joined: "May 19", messages: "2K" },
  { name: "Digital First", plan: "Agency", mrr: "₹29,999", status: "active", joined: "Apr 1", messages: "96K" },
];

const platformStats = [
  { label: "Total Clients", value: "124", change: "+18", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
  { label: "MRR", value: "₹5.8L", change: "+38%", icon: DollarSign, color: "text-neon-green", bg: "bg-neon-green/10" },
  { label: "Total Messages", value: "2.4M", change: "+24%", icon: BarChart3, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Platform Uptime", value: "99.9%", change: "", icon: Server, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { label: "AI Accuracy", value: "94.2%", change: "+2%", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-500/10" },
  { label: "Countries", value: "12", change: "+3", icon: Globe, color: "text-orange-400", bg: "bg-orange-500/10" },
];

export default function AdminPage() {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Admin Sidebar */}
      <div className="w-56 h-screen glass-dark border-r border-white/5 flex flex-col">
        <div className="p-4 border-b border-white/5 flex items-center gap-2">
          <div className="w-7 h-7 bg-neon-green rounded-lg flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-black fill-black" />
          </div>
          <div>
            <div className="text-xs font-black text-white">Neuraxine AI</div>
            <div className="text-[10px] text-neon-green font-medium">Super Admin</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
            { id: "clients", icon: Users, label: "Clients" },
            { id: "revenue", icon: DollarSign, label: "Revenue" },
            { id: "analytics", icon: BarChart3, label: "Analytics" },
            { id: "security", icon: Shield, label: "Security" },
            { id: "settings", icon: Settings, label: "Settings" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                activeNav === item.id ? "bg-neon-green/10 text-neon-green border border-neon-green/20" : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5">
          <Link href="/dashboard" className="flex items-center gap-2 text-xs text-white/30 hover:text-white/60 transition-colors px-3 py-2">
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="h-14 glass-dark border-b border-white/5 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-neon-green" />
            <span className="text-sm font-bold text-white">Admin Panel</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            All Systems Operational
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Platform KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {platformStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl p-4"
              >
                <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-xl font-black text-white">{stat.value}</div>
                <div className="text-[10px] text-white/40 mt-0.5">{stat.label}</div>
                {stat.change && (
                  <div className="text-[10px] text-neon-green mt-0.5">{stat.change}</div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Platform Revenue (MRR)</h3>
                <p className="text-xs text-white/40">Monthly recurring revenue growth</p>
              </div>
              <div className="text-2xl font-black text-neon-green">₹5.8L <span className="text-sm text-neon-green/60">MRR</span></div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="adminRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C6FF00" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#C6FF00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip contentStyle={{ background: "rgba(17,17,17,0.95)", border: "1px solid rgba(198,255,0,0.15)", borderRadius: 8 }} />
                <Area type="monotone" dataKey="mrr" stroke="#C6FF00" strokeWidth={2} fill="url(#adminRevenue)" name="MRR" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Client List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h3 className="text-base font-bold text-white">Client Management</h3>
              <button className="btn-neon px-4 py-2 rounded-xl text-sm font-semibold">
                Add Client
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["Client", "Plan", "MRR", "Messages", "Status", "Joined", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {clients.map((c, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.06 }}
                    className="border-b border-white/3 hover:bg-white/2 transition-colors"
                  >
                    <td className="px-5 py-4 text-sm font-medium text-white">{c.name}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                        c.plan === "Agency" ? "text-purple-400 bg-purple-500/10 border-purple-500/20" :
                        c.plan === "Growth" ? "text-neon-green bg-neon-green/10 border-neon-green/20" :
                        "text-blue-400 bg-blue-500/10 border-blue-500/20"
                      }`}>
                        {c.plan}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-neon-green">{c.mrr}</td>
                    <td className="px-5 py-4 text-sm text-white/60">{c.messages}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                        c.status === "active" ? "text-neon-green bg-neon-green/10 border-neon-green/20" : "text-yellow-400 bg-yellow-400/10 border-yellow-400/20"
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-white/40">{c.joined}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button className="text-xs text-neon-green hover:text-neon-green/80">View</button>
                        <button className="text-xs text-white/30 hover:text-white/60">Edit</button>
                        <button className="text-xs text-red-400/60 hover:text-red-400">Suspend</button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* System Health */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-base font-bold text-white mb-5">System Health</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { service: "API Server", status: "operational", latency: "42ms", uptime: "99.98%" },
                { service: "WhatsApp Gateway", status: "operational", latency: "128ms", uptime: "99.95%" },
                { service: "AI Engine", status: "operational", latency: "1.2s", uptime: "99.92%" },
                { service: "Database", status: "operational", latency: "8ms", uptime: "100%" },
              ].map((s, i) => (
                <div key={i} className="bg-dark-300 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                    <span className="text-sm font-medium text-white">{s.service}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="text-white/40">Latency</div>
                    <div className="text-neon-green font-mono text-right">{s.latency}</div>
                    <div className="text-white/40">Uptime</div>
                    <div className="text-neon-green font-mono text-right">{s.uptime}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
