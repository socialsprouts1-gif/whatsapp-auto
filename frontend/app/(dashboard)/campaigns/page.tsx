"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Plus, Send, Clock, CheckCircle2, XCircle, BarChart3, Users, Eye, Megaphone, Calendar, Upload } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const campaigns = [
  {
    id: 1, name: "Summer Sale Launch", status: "completed", sent: 4820, delivered: 4698,
    read: 3892, replied: 842, date: "May 15, 2025", tag: "Promotional"
  },
  {
    id: 2, name: "Lead Re-engagement", status: "active", sent: 1240, delivered: 1215,
    read: 980, replied: 312, date: "May 20, 2025", tag: "Follow-up"
  },
  {
    id: 3, name: "Appointment Reminders", status: "scheduled", sent: 0, delivered: 0,
    read: 0, replied: 0, date: "May 25, 2025", tag: "Reminder"
  },
  {
    id: 4, name: "New Feature Announcement", status: "draft", sent: 0, delivered: 0,
    read: 0, replied: 0, date: "—", tag: "Info"
  },
];

const performanceData = [
  { name: "Campaign 1", delivered: 97.5, read: 82.1, replied: 17.5 },
  { name: "Campaign 2", delivered: 96.2, read: 78.4, replied: 25.2 },
  { name: "Campaign 3", delivered: 98.1, read: 85.3, replied: 21.8 },
];

const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
  completed: { color: "text-neon-green bg-neon-green/10 border-neon-green/20", icon: CheckCircle2, label: "Completed" },
  active: { color: "text-blue-400 bg-blue-400/10 border-blue-400/20", icon: Send, label: "Active" },
  scheduled: { color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20", icon: Clock, label: "Scheduled" },
  draft: { color: "text-white/40 bg-white/5 border-white/10", icon: XCircle, label: "Draft" },
};

export default function CampaignsPage() {
  const [showNew, setShowNew] = useState(false);
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen">
      <Header title="Campaigns" subtitle="Broadcast & bulk messaging" />
      <div className="p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Sent", value: "62,480", icon: Send, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "Avg Open Rate", value: "84.2%", icon: Eye, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Avg Reply Rate", value: "21.4%", icon: Users, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Campaigns Run", value: "28", icon: Megaphone, color: "text-orange-400", bg: "bg-orange-500/10" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-5"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Action + List */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">All Campaigns</h3>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowNew(true)}
            className="btn-neon px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Campaign
          </motion.button>
        </div>

        {/* Campaigns Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["Campaign", "Status", "Sent", "Delivered", "Read", "Replied", "Date", ""].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c, i) => {
                  const s = statusConfig[c.status];
                  return (
                    <motion.tr
                      key={c.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="border-b border-white/3 hover:bg-white/2 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="font-semibold text-white text-sm">{c.name}</div>
                        <div className="text-xs text-white/30 mt-0.5">{c.tag}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${s.color}`}>
                          <s.icon className="w-3 h-3" />
                          {s.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-white font-medium">{c.sent.toLocaleString()}</td>
                      <td className="px-5 py-4">
                        <div className="text-sm text-white font-medium">{c.delivered.toLocaleString()}</div>
                        {c.sent > 0 && <div className="text-xs text-neon-green">{((c.delivered / c.sent) * 100).toFixed(1)}%</div>}
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-sm text-white font-medium">{c.read.toLocaleString()}</div>
                        {c.sent > 0 && <div className="text-xs text-blue-400">{((c.read / c.sent) * 100).toFixed(1)}%</div>}
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-sm text-white font-medium">{c.replied.toLocaleString()}</div>
                        {c.sent > 0 && <div className="text-xs text-purple-400">{((c.replied / c.sent) * 100).toFixed(1)}%</div>}
                      </td>
                      <td className="px-5 py-4 text-sm text-white/50">{c.date}</td>
                      <td className="px-5 py-4">
                        <button className="text-xs text-neon-green hover:text-neon-green/80 transition-colors font-medium">View →</button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-6">Campaign Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={performanceData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip contentStyle={{ background: "rgba(17,17,17,0.95)", border: "1px solid rgba(198,255,0,0.15)", borderRadius: 8 }} />
              <Bar dataKey="delivered" fill="#C6FF00" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Delivered %" />
              <Bar dataKey="read" fill="#60A5FA" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Read %" />
              <Bar dataKey="replied" fill="#A78BFA" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Replied %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* New Campaign Modal */}
        {showNew && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-card rounded-2xl p-8 w-full max-w-lg border border-neon-green/15"
            >
              <h3 className="text-xl font-bold text-white mb-2">Create New Campaign</h3>
              <p className="text-sm text-white/40 mb-6">Send personalized broadcast messages to your contacts</p>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Campaign Name</label>
                  <input type="text" placeholder="e.g., Summer Offer 2025" className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-neon-green/50 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Message Template</label>
                  <textarea rows={4} placeholder="Hi {name}, we have an exclusive offer for you! 🎉" className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-neon-green/50 transition-colors resize-none" />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-white/50 mb-1.5 block">Recipients</label>
                    <button className="w-full flex items-center gap-2 bg-dark-300 border border-dashed border-white/15 rounded-xl px-4 py-3 text-sm text-white/40 hover:border-neon-green/30 transition-colors">
                      <Upload className="w-4 h-4" />
                      Upload CSV
                    </button>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-white/50 mb-1.5 block">Schedule</label>
                    <input type="datetime-local" className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/60 focus:outline-none focus:border-neon-green/50 transition-colors" />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowNew(false)} className="flex-1 py-3 rounded-xl glass border border-white/10 text-sm text-white/60 hover:text-white transition-colors">
                  Cancel
                </button>
                <button className="flex-1 btn-neon py-3 rounded-xl text-sm font-bold">
                  Create Campaign
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
