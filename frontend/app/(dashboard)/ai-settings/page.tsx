"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Bot, Upload, Plus, Trash2, CheckCircle2, Brain, Zap, Target, Save } from "lucide-react";
import { toast } from "sonner";

const knowledgeBase = [
  { id: 1, name: "Product Catalog.pdf", size: "2.4 MB", type: "PDF", status: "trained", added: "May 10" },
  { id: 2, name: "FAQ Document.docx", size: "148 KB", type: "DOC", status: "trained", added: "May 8" },
  { id: 3, name: "Pricing Guide.xlsx", size: "84 KB", type: "XLS", status: "training", added: "May 20" },
  { id: 4, name: "Company Info.txt", size: "12 KB", type: "TXT", status: "trained", added: "May 5" },
];

const faqs = [
  { q: "What are your working hours?", a: "We're available 24/7 via WhatsApp automation. Human agents are available Mon-Sat, 9 AM to 7 PM IST." },
  { q: "How do I place an order?", a: "You can place orders directly on our website or via WhatsApp by typing 'ORDER' and our bot will guide you." },
  { q: "What is the delivery time?", a: "Standard delivery takes 3-5 business days. Express delivery (1-2 days) is available for ₹199." },
];

const performanceMetrics = [
  { label: "Questions Resolved", value: "94.2%", color: "text-neon-green" },
  { label: "Avg Confidence Score", value: "89.4%", color: "text-blue-400" },
  { label: "Escalations Triggered", value: "5.8%", color: "text-orange-400" },
  { label: "Training Documents", value: "4", color: "text-purple-400" },
];

export default function AISettingsPage() {
  const [prompt, setPrompt] = useState(`You are a professional AI assistant for [Business Name]. Your role is to:
1. Greet customers warmly and professionally
2. Answer questions about our products and services
3. Qualify leads by asking relevant questions
4. Book appointments when requested
5. Escalate to a human agent for complex issues

Always be friendly, concise, and helpful. Never share confidential information.`);

  return (
    <div className="min-h-screen">
      <Header title="AI Settings" subtitle="Configure and train your AI chatbot" />
      <div className="p-6 space-y-6">

        {/* Performance */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {performanceMetrics.map((metric, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-xl p-5">
              <div className="text-2xl font-black mb-0.5" style={{ color: metric.color === "text-neon-green" ? "#C6FF00" : undefined }}>
                <span className={metric.color}>{metric.value}</span>
              </div>
              <div className="text-xs text-white/40">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* System Prompt */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-neon-green" />
              <h3 className="text-base font-bold text-white">AI System Prompt</h3>
            </div>
            <p className="text-xs text-white/40">This defines how your AI behaves and responds to customers.</p>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={10}
              className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/80 focus:outline-none focus:border-neon-green/50 transition-colors resize-none font-mono leading-relaxed"
            />
            <button onClick={() => toast.success("Prompt saved!")} className="btn-neon px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Prompt
            </button>
          </motion.div>

          {/* AI Configuration */}
          <div className="space-y-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-neon-green" />
                <h3 className="text-base font-bold text-white">AI Behavior</h3>
              </div>
              {[
                { label: "Temperature", desc: "Controls creativity (0 = precise, 1 = creative)", value: 0.7, min: 0, max: 1, step: 0.1 },
                { label: "Max Response Length", desc: "Maximum words per AI response", value: 150, min: 50, max: 500, step: 10 },
              ].map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-white/60">{s.label}</span>
                    <span className="text-neon-green font-mono">{s.value}</span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    defaultValue={s.value}
                    className="w-full accent-neon-green"
                  />
                  <p className="text-[10px] text-white/30 mt-1">{s.desc}</p>
                </div>
              ))}
            </motion.div>

            {/* Lead Qualification */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-neon-green" />
                <h3 className="text-sm font-bold text-white">Lead Qualification Questions</h3>
              </div>
              <div className="space-y-2">
                {["What's your budget range?", "What's your timeline?", "How many team members?"].map((q, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-dark-300 rounded-lg">
                    <span className="text-xs text-white/60 flex-1">{q}</span>
                    <button className="text-red-400/50 hover:text-red-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                <button className="w-full py-2.5 border border-dashed border-white/10 rounded-lg text-xs text-white/30 hover:text-white/50 hover:border-white/20 transition-all flex items-center justify-center gap-1">
                  <Plus className="w-3 h-3" /> Add Question
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Knowledge Base */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-neon-green" />
              <h3 className="text-base font-bold text-white">Knowledge Base</h3>
            </div>
            <button className="btn-neon px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2">
              <Upload className="w-3.5 h-3.5" /> Upload Document
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {knowledgeBase.map((doc, i) => (
              <div key={doc.id} className="flex items-center gap-3 p-4 bg-dark-300 rounded-xl">
                <div className="w-10 h-10 bg-neon-green/10 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-neon-green">{doc.type}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{doc.name}</div>
                  <div className="text-xs text-white/40">{doc.size} · {doc.added}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {doc.status === "trained" ? (
                    <CheckCircle2 className="w-4 h-4 text-neon-green" />
                  ) : (
                    <div className="w-4 h-4 border-2 border-neon-green/30 border-t-neon-green rounded-full animate-spin" />
                  )}
                  <button className="text-red-400/50 hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Training */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-white">FAQ Training</h3>
            <button className="glass px-3 py-2 rounded-lg text-sm text-neon-green border border-neon-green/20 hover:bg-neon-green/5 transition-colors flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add FAQ
            </button>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="p-4 bg-dark-300 rounded-xl">
                <div className="text-sm font-semibold text-white mb-2">{faq.q}</div>
                <div className="text-xs text-white/50 leading-relaxed">{faq.a}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
