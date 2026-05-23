"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Plus, Play, Pause, Zap, MessageCircle, Clock, GitBranch, CheckCircle2, ArrowRight, Bot, Bell } from "lucide-react";

const workflows = [
  {
    id: 1, name: "New Lead Welcome", status: "active", trigger: "New Contact", runs: 1240,
    success: 98.2, desc: "Welcomes new leads and qualifies them automatically",
    steps: ["Trigger: New Contact", "Wait 1 min", "Send Welcome Message", "AI Qualify Lead", "Tag & Route"]
  },
  {
    id: 2, name: "Follow-up Sequence", status: "active", trigger: "No Reply in 24h", runs: 840,
    success: 72.4, desc: "Automatic follow-up if lead doesn't respond",
    steps: ["Trigger: No Reply 24h", "Send Follow-up 1", "Wait 48h", "Send Follow-up 2", "Mark as Cold"]
  },
  {
    id: 3, name: "Appointment Reminder", status: "active", trigger: "Appointment Booked", runs: 320,
    success: 95.1, desc: "Sends reminders before scheduled appointments",
    steps: ["Trigger: Booking Confirmed", "24h Before: Send Reminder", "2h Before: Send Reminder", "Post-meet: Send Feedback"]
  },
  {
    id: 4, name: "Payment Recovery", status: "paused", trigger: "Payment Failed", runs: 48,
    success: 44.2, desc: "Attempts to recover failed payments via WhatsApp",
    steps: ["Trigger: Payment Failed", "Notify Customer", "Wait 2h", "Send Payment Link", "Escalate if No Action"]
  },
];

const triggerTypes = [
  { icon: MessageCircle, label: "New Message", color: "text-neon-green" },
  { icon: Clock, label: "Time Delay", color: "text-blue-400" },
  { icon: GitBranch, label: "Condition", color: "text-purple-400" },
  { icon: Bot, label: "AI Action", color: "text-orange-400" },
  { icon: Bell, label: "Send Message", color: "text-cyan-400" },
  { icon: CheckCircle2, label: "Tag/Label", color: "text-yellow-400" },
];

export default function AutomationPage() {
  const [selected, setSelected] = useState(workflows[0]);

  return (
    <div className="min-h-screen">
      <Header title="Automation" subtitle="Visual workflow builder" />
      <div className="p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Active Workflows", value: "12", icon: Zap, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "Total Runs Today", value: "2,408", icon: Play, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Avg Success Rate", value: "89.4%", icon: CheckCircle2, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "Hours Saved/Day", value: "18h", icon: Clock, color: "text-orange-400", bg: "bg-orange-500/10" },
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

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Workflows List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Workflows</h3>
              <button className="btn-neon px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" /> New
              </button>
            </div>

            {workflows.map((wf, i) => (
              <motion.div
                key={wf.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelected(wf)}
                className={`glass-card rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                  selected.id === wf.id ? "border-neon-green/30 bg-neon-green/5" : "hover:border-white/15"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-sm font-semibold text-white">{wf.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">{wf.trigger}</div>
                  </div>
                  <button className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                    wf.status === "active" ? "bg-neon-green/10 text-neon-green" : "bg-white/5 text-white/30"
                  }`}>
                    {wf.status === "active" ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3" />}
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">{wf.runs} runs</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-16 bg-dark-400 rounded-full h-1">
                      <div className="h-1 rounded-full bg-neon-green" style={{ width: `${wf.success}%` }} />
                    </div>
                    <span className="text-xs text-neon-green font-mono">{wf.success}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Workflow Builder Preview */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-2xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-white">{selected.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{selected.desc}</p>
                </div>
                <div className="flex gap-2">
                  <button className="glass px-3 py-2 rounded-lg text-xs text-white/60 border border-white/8 hover:text-white transition-colors">
                    Edit
                  </button>
                  <button className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                    selected.status === "active" ? "bg-neon-green/10 text-neon-green border border-neon-green/20" : "glass border border-white/8 text-white/40"
                  }`}>
                    {selected.status === "active" ? "Active" : "Paused"}
                  </button>
                </div>
              </div>

              {/* Visual flow */}
              <div className="flex flex-col items-center gap-2">
                {selected.steps.map((step, i) => (
                  <div key={i} className="w-full max-w-sm">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-4 rounded-xl border flex items-center gap-3 ${
                        i === 0
                          ? "border-neon-green/30 bg-neon-green/5"
                          : "glass border-white/8"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        i === 0 ? "bg-neon-green/20" : "bg-dark-400"
                      }`}>
                        {i === 0 && <Zap className="w-4 h-4 text-neon-green" />}
                        {step.includes("Wait") && <Clock className="w-4 h-4 text-blue-400" />}
                        {step.includes("Send") && <MessageCircle className="w-4 h-4 text-cyan-400" />}
                        {step.includes("AI") && <Bot className="w-4 h-4 text-purple-400" />}
                        {step.includes("Tag") && <CheckCircle2 className="w-4 h-4 text-yellow-400" />}
                        {step.includes("Mark") && <CheckCircle2 className="w-4 h-4 text-white/30" />}
                        {step.includes("Notify") && <Bell className="w-4 h-4 text-orange-400" />}
                        {step.includes("Escalate") && <GitBranch className="w-4 h-4 text-red-400" />}
                        {step.includes("Booking") && <CheckCircle2 className="w-4 h-4 text-neon-green" />}
                        {step.includes("Feedback") && <MessageCircle className="w-4 h-4 text-cyan-400" />}
                        {step.includes("Before") && <Clock className="w-4 h-4 text-blue-400" />}
                        {step.includes("Remind") && <Bell className="w-4 h-4 text-orange-400" />}
                        {step.includes("meet") && <CheckCircle2 className="w-4 h-4 text-yellow-400" />}
                        {(i > 0 && !step.includes("Wait") && !step.includes("Send") && !step.includes("AI") && !step.includes("Tag") && !step.includes("Mark") && !step.includes("Notify") && !step.includes("Escalate") && !step.includes("Booking") && !step.includes("Feedback") && !step.includes("Before") && !step.includes("Remind") && !step.includes("meet")) && (
                          <span className="text-xs text-white/40 font-mono">{i + 1}</span>
                        )}
                      </div>
                      <span className="text-sm text-white">{step}</span>
                    </motion.div>
                    {i < selected.steps.length - 1 && (
                      <div className="flex justify-center py-1">
                        <ArrowRight className="w-3.5 h-3.5 text-white/20 rotate-90" />
                      </div>
                    )}
                  </div>
                ))}

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-4 flex items-center gap-2 text-xs text-neon-green/60 hover:text-neon-green transition-colors border border-dashed border-neon-green/20 px-4 py-2.5 rounded-xl hover:border-neon-green/40"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Step
                </motion.button>
              </div>

              {/* Step types */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-xs text-white/30 mb-3">Available steps</p>
                <div className="grid grid-cols-3 gap-2">
                  {triggerTypes.map((t, i) => (
                    <button key={i} className="flex items-center gap-2 p-2.5 glass rounded-lg border border-white/5 hover:border-white/15 transition-colors text-xs text-white/50 hover:text-white">
                      <t.icon className={`w-3.5 h-3.5 ${t.color}`} />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
