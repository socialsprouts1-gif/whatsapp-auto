"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Plus, Search, Tag, Phone, Mail, Calendar, DollarSign, MoreVertical, TrendingUp, User, Star } from "lucide-react";

const stages = [
  { id: "new", label: "New Lead", color: "border-blue-500/30 bg-blue-500/5", dot: "bg-blue-500" },
  { id: "contacted", label: "Contacted", color: "border-yellow-500/30 bg-yellow-500/5", dot: "bg-yellow-500" },
  { id: "qualified", label: "Qualified", color: "border-purple-500/30 bg-purple-500/5", dot: "bg-purple-500" },
  { id: "proposal", label: "Proposal", color: "border-orange-500/30 bg-orange-500/5", dot: "bg-orange-500" },
  { id: "won", label: "Won", color: "border-neon-green/30 bg-neon-green/5", dot: "bg-neon-green" },
];

const leads: Record<string, any[]> = {
  new: [
    { id: 1, name: "Priya Mehta", company: "EduPro Institute", value: "₹48,000", avatar: "PM", priority: "hot", date: "Today" },
    { id: 2, name: "Rahul Singh", company: "TechCorp Solutions", value: "₹92,000", avatar: "RS", priority: "warm", date: "Yesterday" },
  ],
  contacted: [
    { id: 3, name: "Sanya Gupta", company: "Wellness Studio", value: "₹24,000", avatar: "SG", priority: "warm", date: "May 20" },
  ],
  qualified: [
    { id: 4, name: "Arjun Patel", company: "Real Estate Pro", value: "₹1,80,000", avatar: "AP", priority: "hot", date: "May 18" },
    { id: 5, name: "Neha Joshi", company: "Digital First Agency", value: "₹3,60,000", avatar: "NJ", priority: "hot", date: "May 17" },
  ],
  proposal: [
    { id: 6, name: "Vikram Singh", company: "D2C Brand Co", value: "₹72,000", avatar: "VS", priority: "warm", date: "May 15" },
  ],
  won: [
    { id: 7, name: "Anita Sharma", company: "Fashion House", value: "₹1,44,000", avatar: "AS", priority: "hot", date: "May 12" },
  ],
};

const priorityBadge: Record<string, string> = {
  hot: "bg-red-500/10 text-red-400 border-red-500/20",
  warm: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  cold: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

export default function CRMPage() {
  const [view, setView] = useState<"kanban" | "list">("kanban");

  const totalPipeline = Object.values(leads).flat().reduce((acc, l) => {
    const val = parseInt(l.value.replace(/[₹,]/g, ""));
    return acc + val;
  }, 0);

  return (
    <div className="min-h-screen">
      <Header title="CRM" subtitle="Pipeline & lead management" />
      <div className="p-6 space-y-6">

        {/* Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Pipeline", value: `₹${(totalPipeline / 100000).toFixed(1)}L`, icon: DollarSign, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "Active Leads", value: Object.values(leads).flat().length, icon: User, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Won This Month", value: "₹1.44L", icon: Star, color: "text-yellow-400", bg: "bg-yellow-500/10" },
            { label: "Win Rate", value: "28%", icon: TrendingUp, color: "text-purple-400", bg: "bg-purple-500/10" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-xl p-5"
            >
              <div className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} style={{ width: 18, height: 18 }} />
              </div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* View toggle + actions */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1 glass p-1 rounded-xl border border-white/8">
            {(["kanban", "list"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                  view === v ? "bg-neon-green/10 text-neon-green border border-neon-green/20" : "text-white/40"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <button className="btn-neon px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>

        {/* Kanban Board */}
        {view === "kanban" && (
          <div className="flex gap-4 overflow-x-auto pb-4">
            {stages.map((stage) => (
              <div key={stage.id} className="min-w-[260px] w-[260px]">
                <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-xl border ${stage.color}`}>
                  <div className={`w-2 h-2 rounded-full ${stage.dot}`} />
                  <span className="text-sm font-semibold text-white">{stage.label}</span>
                  <span className="ml-auto text-xs text-white/40 font-mono">{leads[stage.id]?.length || 0}</span>
                </div>

                <div className="space-y-3">
                  {(leads[stage.id] || []).map((lead, i) => (
                    <motion.div
                      key={lead.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -2 }}
                      className="glass-card rounded-xl p-4 cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-dark-400 flex items-center justify-center">
                            <span className="text-xs font-bold text-white/70">{lead.avatar}</span>
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{lead.name}</div>
                            <div className="text-xs text-white/40">{lead.company}</div>
                          </div>
                        </div>
                        <button className="text-white/20 hover:text-white/50 transition-colors">
                          <MoreVertical className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-neon-green">{lead.value}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border capitalize ${priorityBadge[lead.priority]}`}>
                          {lead.priority}
                        </span>
                      </div>
                      <div className="text-[10px] text-white/25 mt-2">{lead.date}</div>
                    </motion.div>
                  ))}

                  <button className="w-full py-2.5 glass border border-dashed border-white/10 rounded-xl text-xs text-white/30 hover:text-white/50 hover:border-white/20 transition-all flex items-center justify-center gap-1">
                    <Plus className="w-3 h-3" />
                    Add Lead
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List view */}
        {view === "list" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["Contact", "Stage", "Value", "Priority", "Date", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(leads).flatMap(([stageId, items]) =>
                  items.map((lead) => {
                    const stage = stages.find(s => s.id === stageId)!;
                    return (
                      <tr key={lead.id} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-dark-400 flex items-center justify-center">
                              <span className="text-xs font-bold text-white/70">{lead.avatar}</span>
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">{lead.name}</div>
                              <div className="text-xs text-white/40">{lead.company}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border`} style={{ borderColor: "rgba(198,255,0,0.2)", color: "rgba(198,255,0,0.8)", background: "rgba(198,255,0,0.05)" }}>
                            <div className={`w-1.5 h-1.5 rounded-full ${stage.dot}`} />
                            {stage.label}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm font-bold text-neon-green">{lead.value}</td>
                        <td className="px-5 py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full border capitalize ${priorityBadge[lead.priority]}`}>{lead.priority}</span>
                        </td>
                        <td className="px-5 py-4 text-sm text-white/50">{lead.date}</td>
                        <td className="px-5 py-4">
                          <div className="flex gap-2">
                            <button className="text-xs text-neon-green hover:text-neon-green/80 transition-colors">View</button>
                            <button className="text-xs text-white/30 hover:text-white/60 transition-colors">Edit</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
