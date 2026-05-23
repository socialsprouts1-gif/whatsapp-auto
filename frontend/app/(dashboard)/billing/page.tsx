"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { CreditCard, CheckCircle2, TrendingUp, Download, Calendar, Zap, Star } from "lucide-react";

const invoices = [
  { id: "INV-2025-005", date: "May 1, 2025", amount: "₹12,999", status: "paid", plan: "Growth Plan" },
  { id: "INV-2025-004", date: "Apr 1, 2025", amount: "₹12,999", status: "paid", plan: "Growth Plan" },
  { id: "INV-2025-003", date: "Mar 1, 2025", amount: "₹12,999", status: "paid", plan: "Growth Plan" },
  { id: "INV-2025-002", date: "Feb 1, 2025", amount: "₹4,999", status: "paid", plan: "Starter Plan" },
];

const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/month",
    current: false,
    features: ["1 WhatsApp Number", "1,000 conversations", "Basic AI", "5 Workflows"],
  },
  {
    name: "Growth",
    price: "₹12,999",
    period: "/month",
    current: true,
    features: ["3 WhatsApp Numbers", "10,000 conversations", "GPT-4 AI", "Unlimited Workflows", "Multi-Agent (5)", "Full CRM", "Priority Support"],
  },
  {
    name: "Agency",
    price: "₹29,999",
    period: "/month",
    current: false,
    features: ["Unlimited Numbers", "Unlimited conversations", "Custom AI Training", "White-label", "API Access", "Dedicated Manager"],
  },
];

const usage = [
  { label: "Conversations", used: 4820, total: 10000, color: "bg-neon-green" },
  { label: "AI Responses", used: 3940, total: 5000, color: "bg-blue-400" },
  { label: "Broadcast Contacts", used: 2400, total: 5000, color: "bg-purple-400" },
  { label: "Team Agents", used: 3, total: 5, color: "bg-orange-400" },
];

export default function BillingPage() {
  return (
    <div className="min-h-screen">
      <Header title="Billing" subtitle="Manage your subscription and payments" />
      <div className="p-6 space-y-6">

        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 border border-neon-green/15"
          style={{ boxShadow: "0 0 30px rgba(198,255,0,0.08)" }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-neon-green fill-neon-green" />
                <span className="text-xs text-neon-green font-semibold uppercase tracking-wider">Current Plan</span>
              </div>
              <h3 className="text-2xl font-black text-white">Growth Plan</h3>
              <p className="text-white/50 text-sm mt-1">Renews on June 1, 2025 · <span className="text-neon-green font-semibold">₹12,999/month</span></p>
            </div>
            <div className="flex gap-3">
              <button className="glass px-4 py-2.5 rounded-xl text-sm font-medium text-white/60 border border-white/10 hover:text-white hover:border-white/20 transition-all">
                Cancel Plan
              </button>
              <button className="btn-neon px-5 py-2.5 rounded-xl text-sm font-bold">
                Upgrade to Agency
              </button>
            </div>
          </div>
        </motion.div>

        {/* Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-base font-bold text-white mb-5">Usage This Month</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {usage.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">{item.label}</span>
                  <span className="font-semibold text-white">{item.used.toLocaleString()} / {item.total.toLocaleString()}</span>
                </div>
                <div className="w-full bg-dark-400 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.used / item.total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                    className={`h-2 rounded-full ${item.color}`}
                    style={item.color === "bg-neon-green" ? { boxShadow: "0 0 6px rgba(198,255,0,0.5)" } : {}}
                  />
                </div>
                <div className="text-xs text-white/30 mt-1">{((item.used / item.total) * 100).toFixed(1)}% used</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Plans */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">Available Plans</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className={`rounded-xl p-5 ${
                  plan.current
                    ? "border-2 border-neon-green/40 bg-neon-green/5"
                    : "glass-card"
                }`}
              >
                {plan.current && (
                  <div className="text-xs font-bold text-neon-green mb-3 uppercase tracking-wider">✓ Current Plan</div>
                )}
                <h4 className="font-bold text-white text-lg">{plan.name}</h4>
                <div className="flex items-end gap-1 my-2">
                  <span className={`text-2xl font-black ${plan.current ? "text-neon-green" : "text-white"}`}>{plan.price}</span>
                  <span className="text-white/40 text-xs pb-1">{plan.period}</span>
                </div>
                <ul className="space-y-2 my-4">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-white/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neon-green/60 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {!plan.current && (
                  <button className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    i === 2
                      ? "btn-neon"
                      : "glass border border-white/10 text-white/60 hover:text-white hover:border-neon-green/20"
                  }`}>
                    {i === 2 ? "Upgrade Now" : "Downgrade"}
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-white">Payment Method</h3>
            <button className="text-sm text-neon-green hover:text-neon-green/80 transition-colors">+ Add New</button>
          </div>
          <div className="flex items-center gap-4 p-4 bg-dark-300 rounded-xl border border-white/8">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-blue-700 rounded-md flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Visa ending in 4242</div>
              <div className="text-xs text-white/40">Expires 12/26</div>
            </div>
            <div className="ml-auto text-xs text-neon-green bg-neon-green/10 px-2 py-1 rounded-full border border-neon-green/20">
              Default
            </div>
          </div>
        </motion.div>

        {/* Invoice History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-white/5">
            <h3 className="text-base font-bold text-white">Invoice History</h3>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {["Invoice", "Date", "Plan", "Amount", "Status", ""].map((h) => (
                  <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <tr key={inv.id} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-white/60">{inv.id}</td>
                  <td className="px-6 py-4 text-sm text-white/60">{inv.date}</td>
                  <td className="px-6 py-4 text-sm text-white">{inv.plan}</td>
                  <td className="px-6 py-4 text-sm font-bold text-white">{inv.amount}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20 font-medium">
                      Paid
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-neon-green transition-colors">
                      <Download className="w-3.5 h-3.5" />
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
