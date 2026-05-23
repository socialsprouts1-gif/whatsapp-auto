"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Search, Plus, Upload, Download, Filter, Phone, Mail, Tag, MoreVertical, Users } from "lucide-react";

const contacts = [
  { id: 1, name: "Priya Mehta", phone: "+91 98765 43210", email: "priya@example.com", tags: ["Hot Lead", "Education"], messages: 24, added: "May 20" },
  { id: 2, name: "Arjun Patel", phone: "+91 87654 32109", email: "arjun@company.com", tags: ["Warm", "Real Estate"], messages: 12, added: "May 18" },
  { id: 3, name: "Sanya Gupta", phone: "+91 76543 21098", email: "sanya@wellness.in", tags: ["Customer", "Health"], messages: 38, added: "May 15" },
  { id: 4, name: "Vikram Singh", phone: "+91 65432 10987", email: "vikram@brand.com", tags: ["D2C", "E-commerce"], messages: 7, added: "May 12" },
  { id: 5, name: "Neha Joshi", phone: "+91 54321 09876", email: "neha@agency.io", tags: ["Agency", "Marketing"], messages: 52, added: "May 10" },
  { id: 6, name: "Rahul Kumar", phone: "+91 43210 98765", email: "rahul@startup.in", tags: ["New", "SaaS"], messages: 3, added: "May 23" },
];

const tagColors: Record<string, string> = {
  "Hot Lead": "bg-red-500/10 text-red-400 border-red-500/20",
  "Warm": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "Customer": "bg-neon-green/10 text-neon-green border-neon-green/20",
  "Education": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Real Estate": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "D2C": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Agency": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "New": "bg-white/5 text-white/40 border-white/10",
  default: "bg-white/5 text-white/40 border-white/10",
};

export default function ContactsPage() {
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Header title="Contacts" subtitle="Manage your contact list" />
      <div className="p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Contacts", value: "4,820", icon: Users, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "Added This Month", value: "+248", icon: Plus, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Active Chats", value: "124", icon: Phone, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Unsubscribed", value: "32", icon: Mail, color: "text-orange-400", bg: "bg-orange-500/10" },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-xl p-5">
              <div className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} style={{ width: 18, height: 18 }} />
              </div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 glass px-3 py-2.5 rounded-xl border border-white/8 flex-1 min-w-48">
            <Search className="w-4 h-4 text-white/30 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts..."
              className="bg-transparent outline-none text-white/60 text-sm placeholder-white/25 flex-1"
            />
          </div>
          <button className="glass px-4 py-2.5 rounded-xl text-sm text-white/60 border border-white/8 flex items-center gap-2 hover:text-white transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="glass px-4 py-2.5 rounded-xl text-sm text-white/60 border border-white/8 flex items-center gap-2 hover:text-white transition-colors">
            <Upload className="w-4 h-4" /> Import CSV
          </button>
          <button className="glass px-4 py-2.5 rounded-xl text-sm text-white/60 border border-white/8 flex items-center gap-2 hover:text-white transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <button className="btn-neon px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Contact
          </button>
        </div>

        {/* Contacts Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {["Contact", "Phone", "Tags", "Messages", "Added", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="border-b border-white/3 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-dark-400 flex items-center justify-center">
                        <span className="text-xs font-bold text-white/70">{c.name.split(" ").map(n => n[0]).join("")}</span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{c.name}</div>
                        <div className="text-xs text-white/40">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-white/60 font-mono">{c.phone}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1.5 flex-wrap">
                      {c.tags.map((tag) => (
                        <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full border ${tagColors[tag] || tagColors.default}`}>{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-white/60">{c.messages}</td>
                  <td className="px-5 py-4 text-sm text-white/40">{c.added}</td>
                  <td className="px-5 py-4">
                    <button className="text-white/20 hover:text-white/60 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
