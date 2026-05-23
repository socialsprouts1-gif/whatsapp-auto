"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import {
  MessageCircle, Users, TrendingUp, Bot, Zap, ArrowUpRight,
  ArrowDownRight, Calendar, Target, DollarSign, Clock, Phone,
  CheckCircle2, AlertCircle, Circle
} from "lucide-react";

const messageData = [
  { day: "Mon", messages: 420, leads: 38, conversions: 12 },
  { day: "Tue", messages: 580, leads: 52, conversions: 18 },
  { day: "Wed", messages: 490, leads: 44, conversions: 15 },
  { day: "Thu", messages: 720, leads: 68, conversions: 24 },
  { day: "Fri", messages: 840, leads: 82, conversions: 31 },
  { day: "Sat", messages: 960, leads: 95, conversions: 38 },
  { day: "Sun", messages: 680, leads: 60, conversions: 22 },
];

const revenueData = [
  { month: "Jan", revenue: 48000, target: 50000 },
  { month: "Feb", revenue: 62000, target: 55000 },
  { month: "Mar", revenue: 58000, target: 60000 },
  { month: "Apr", revenue: 79000, target: 65000 },
  { month: "May", revenue: 91000, target: 75000 },
  { month: "Jun", revenue: 105000, target: 85000 },
];

const funnelData = [
  { name: "Leads Contacted", value: 1240, color: "#C6FF00" },
  { name: "Engaged", value: 840, color: "#A3D900" },
  { name: "Qualified", value: 520, color: "#7AB800" },
  { name: "Converted", value: 248, color: "#558000" },
];

const recentConversations = [
  { name: "Priya Mehta", msg: "I'd like to know about admission process", time: "2m ago", status: "ai", avatar: "PM" },
  { name: "Arjun Patel", msg: "Can you send me the pricing details?", time: "8m ago", status: "human", avatar: "AP" },
  { name: "Sanya Gupta", msg: "I want to book an appointment for Monday", time: "15m ago", status: "ai", avatar: "SG" },
  { name: "Vikram Singh", msg: "What are your working hours?", time: "22m ago", status: "resolved", avatar: "VS" },
  { name: "Neha Joshi", msg: "Please send the brochure again", time: "31m ago", status: "ai", avatar: "NJ" },
];

const stats = [
  {
    label: "Total Leads",
    value: "2,847",
    change: "+18.2%",
    positive: true,
    icon: Users,
    sub: "This month",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    label: "Messages Sent",
    value: "48,291",
    change: "+24.5%",
    positive: true,
    icon: MessageCircle,
    sub: "This month",
    color: "text-neon-green",
    bg: "bg-neon-green/10",
  },
  {
    label: "AI Response Rate",
    value: "98.7%",
    change: "+2.1%",
    positive: true,
    icon: Bot,
    sub: "Avg response: 1.2s",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    label: "Revenue",
    value: "₹2.4L",
    change: "+31.4%",
    positive: true,
    icon: DollarSign,
    sub: "From WhatsApp leads",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    label: "Conversion Rate",
    value: "19.8%",
    change: "-1.2%",
    positive: false,
    icon: Target,
    sub: "vs 21% last month",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    label: "Avg Response Time",
    value: "1.2s",
    change: "-0.3s",
    positive: true,
    icon: Clock,
    sub: "AI-powered speed",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-dark px-4 py-3 rounded-xl border border-neon-green/15 shadow-2xl">
        <p className="text-xs text-white/50 mb-2">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name}: {typeof p.value === 'number' && p.value > 1000 ? `₹${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Header title="Dashboard" subtitle="Welcome back, Rahul 👋" />

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -3 }}
              className="glass-card rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.positive ? "text-neon-green" : "text-red-400"}`}>
                  {stat.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-black text-white mb-0.5">{stat.value}</div>
              <div className="text-xs text-white/40">{stat.label}</div>
              <div className="text-[10px] text-white/25 mt-0.5">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Messages & Leads Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card rounded-xl p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Messages & Lead Activity</h3>
                <p className="text-xs text-white/40">Last 7 days performance</p>
              </div>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-neon-green" />
                  <span className="text-white/50">Messages</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-white/50">Leads</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={messageData}>
                <defs>
                  <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C6FF00" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#C6FF00" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#60A5FA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="messages" stroke="#C6FF00" strokeWidth={2} fill="url(#colorMsg)" name="Messages" dot={false} />
                <Area type="monotone" dataKey="leads" stroke="#60A5FA" strokeWidth={2} fill="url(#colorLeads)" name="Leads" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Lead Funnel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-base font-bold text-white mb-1">Lead Funnel</h3>
            <p className="text-xs text-white/40 mb-6">Conversion pipeline</p>
            <div className="space-y-3">
              {funnelData.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-white/60">{item.name}</span>
                    <span className="font-bold" style={{ color: item.color }}>{item.value}</span>
                  </div>
                  <div className="w-full bg-dark-400 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.value / 1240) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="text-xs text-white/40 mb-1">Overall conversion</div>
              <div className="text-3xl font-black text-neon-green">20.0%</div>
            </div>
          </motion.div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass-card rounded-xl p-6 lg:col-span-3"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Revenue Analytics</h3>
                <p className="text-xs text-white/40">Monthly revenue vs target</p>
              </div>
              <div className="glass px-3 py-1.5 rounded-lg border border-neon-green/20 text-xs font-semibold text-neon-green">
                +31.4% ↑
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#C6FF00" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="target" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Conversations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="glass-card rounded-xl p-6 lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-white">Live Conversations</h3>
              <span className="text-xs text-neon-green glass px-2 py-1 rounded-full border border-neon-green/20">
                {recentConversations.filter(c => c.status === 'ai').length} AI active
              </span>
            </div>
            <div className="space-y-3">
              {recentConversations.map((conv, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/3 transition-colors cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-dark-400 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-white/70">{conv.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{conv.name}</span>
                      <span className="text-[10px] text-white/30">{conv.time}</span>
                    </div>
                    <p className="text-[11px] text-white/45 truncate mt-0.5">{conv.msg}</p>
                  </div>
                  <div className="shrink-0">
                    {conv.status === "ai" && <Bot className="w-3.5 h-3.5 text-neon-green" />}
                    {conv.status === "human" && <Phone className="w-3.5 h-3.5 text-blue-400" />}
                    {conv.status === "resolved" && <CheckCircle2 className="w-3.5 h-3.5 text-white/20" />}
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-xs text-neon-green glass border border-neon-green/15 rounded-lg hover:border-neon-green/30 transition-colors">
              View All Conversations →
            </button>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="grid lg:grid-cols-4 gap-4">
          {/* Quick actions */}
          {[
            { label: "Send Broadcast", icon: MessageCircle, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "Add Contact", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Create Workflow", icon: Zap, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Book Appointment", icon: Calendar, color: "text-orange-400", bg: "bg-orange-500/10" },
          ].map((action, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.05 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className="glass-card rounded-xl p-4 flex items-center gap-3 text-left hover:border-white/15 transition-all"
            >
              <div className={`w-10 h-10 ${action.bg} rounded-lg flex items-center justify-center`}>
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <span className="text-sm font-semibold text-white">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
