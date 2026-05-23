"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";
import { TrendingUp, MessageCircle, Bot, DollarSign, Users, Clock, Target, Zap } from "lucide-react";

const messageVolume = [
  { date: "May 1", sent: 420, received: 380, ai: 350 },
  { date: "May 5", sent: 580, received: 510, ai: 490 },
  { date: "May 10", sent: 720, received: 640, ai: 610 },
  { date: "May 15", sent: 840, received: 780, ai: 740 },
  { date: "May 20", sent: 960, received: 890, ai: 860 },
  { date: "May 23", sent: 1120, received: 1020, ai: 980 },
];

const conversionFunnel = [
  { stage: "Leads In", count: 2847, pct: 100 },
  { stage: "Engaged", count: 2120, pct: 74.5 },
  { stage: "Qualified", count: 1340, pct: 47.1 },
  { stage: "Proposal", count: 780, pct: 27.4 },
  { stage: "Converted", count: 564, pct: 19.8 },
];

const aiPerformance = [
  { metric: "Accuracy", value: 94 },
  { metric: "Speed", value: 98 },
  { metric: "Satisfaction", value: 89 },
  { metric: "Resolution", value: 82 },
  { metric: "Escalation", value: 76 },
  { metric: "Engagement", value: 91 },
];

const campaignROI = [
  { name: "Summer Sale", spent: 5000, revenue: 48000, roi: 860 },
  { name: "Re-engage", spent: 3000, revenue: 28000, roi: 833 },
  { name: "Launch", spent: 8000, revenue: 92000, roi: 1050 },
  { name: "Reminder", spent: 2000, revenue: 18000, roi: 800 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-dark px-4 py-3 rounded-xl border border-neon-green/15">
        <p className="text-xs text-white/50 mb-2">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-xs font-semibold" style={{ color: p.color || "#C6FF00" }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen">
      <Header title="Analytics" subtitle="Deep insights into your performance" />
      <div className="p-6 space-y-6">

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Messages Sent", value: "48,291", change: "+24%", icon: MessageCircle, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "AI Accuracy", value: "94.2%", change: "+2.1%", icon: Bot, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Revenue Attributed", value: "₹8.4L", change: "+31%", icon: DollarSign, color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { label: "Avg Response Time", value: "1.2s", change: "-0.3s", icon: Clock, color: "text-cyan-400", bg: "bg-cyan-500/10" },
          ].map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-9 h-9 ${kpi.bg} rounded-lg flex items-center justify-center`}>
                  <kpi.icon className={`w-4.5 h-4.5 ${kpi.color}`} style={{ width: 18, height: 18 }} />
                </div>
                <span className="text-xs font-semibold text-neon-green bg-neon-green/10 px-2 py-0.5 rounded-full">
                  {kpi.change}
                </span>
              </div>
              <div className="text-2xl font-black text-white">{kpi.value}</div>
              <div className="text-xs text-white/40 mt-1">{kpi.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Message Volume Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Message Volume</h3>
              <p className="text-xs text-white/40">Sent, received & AI-handled messages</p>
            </div>
            <div className="flex gap-4 text-xs">
              {[
                { color: "#C6FF00", label: "Sent" },
                { color: "#60A5FA", label: "Received" },
                { color: "#A78BFA", label: "AI Handled" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                  <span className="text-white/50">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={messageVolume}>
              <defs>
                {["#C6FF00", "#60A5FA", "#A78BFA"].map((color, i) => (
                  <linearGradient key={i} id={`grad${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.15} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="sent" stroke="#C6FF00" strokeWidth={2} fill="url(#grad0)" name="Sent" dot={false} />
              <Area type="monotone" dataKey="received" stroke="#60A5FA" strokeWidth={2} fill="url(#grad1)" name="Received" dot={false} />
              <Area type="monotone" dataKey="ai" stroke="#A78BFA" strokeWidth={2} fill="url(#grad2)" name="AI Handled" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Grid: Funnel + Radar */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Conversion Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-base font-bold text-white mb-6">Conversion Funnel</h3>
            <div className="space-y-4">
              {conversionFunnel.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/70">{item.stage}</span>
                    <div className="flex gap-3">
                      <span className="font-bold text-white">{item.count.toLocaleString()}</span>
                      <span className="text-neon-green font-mono text-xs">{item.pct}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-dark-400 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-2.5 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, #C6FF00, ${i === 4 ? "#C6FF00" : "rgba(198,255,0,0.5)"})`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Performance Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="text-base font-bold text-white mb-6">AI Performance Score</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={aiPerformance}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: "rgba(255,255,255,0.2)", fontSize: 9 }} domain={[0, 100]} />
                <Radar name="Score" dataKey="value" stroke="#C6FF00" fill="#C6FF00" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Campaign ROI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-base font-bold text-white mb-6">Campaign ROI Analysis</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["Campaign", "Spent", "Revenue", "ROI", "Performance"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {campaignROI.map((c, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    className="border-b border-white/3 hover:bg-white/2 transition-colors"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-white">{c.name}</td>
                    <td className="px-4 py-3 text-sm text-white/60">₹{c.spent.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-neon-green">₹{c.revenue.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-black text-neon-green">{c.roi}%</span>
                    </td>
                    <td className="px-4 py-3 w-40">
                      <div className="w-full bg-dark-400 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-neon-green"
                          style={{ width: `${Math.min(c.roi / 12, 100)}%` }}
                        />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
