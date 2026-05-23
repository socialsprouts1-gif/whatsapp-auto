"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Search, Bot, Phone, CheckCircle2, Send, Paperclip, Smile, MoreVertical, User, Tag, Star, Clock } from "lucide-react";

const contacts = [
  { id: 1, name: "Priya Mehta", number: "+91 98765 43210", lastMsg: "I'd like to know about pricing", time: "2m", status: "ai", unread: 3, avatar: "PM", tag: "Hot Lead" },
  { id: 2, name: "Arjun Patel", number: "+91 87654 32109", lastMsg: "Can you send me the brochure?", time: "8m", status: "human", unread: 1, avatar: "AP", tag: "Warm" },
  { id: 3, name: "Sanya Gupta", number: "+91 76543 21098", lastMsg: "I want to book an appointment", time: "15m", status: "ai", unread: 0, avatar: "SG", tag: "New" },
  { id: 4, name: "Vikram Singh", number: "+91 65432 10987", lastMsg: "Thank you for the information!", time: "32m", status: "resolved", unread: 0, avatar: "VS", tag: "Customer" },
  { id: 5, name: "Neha Joshi", number: "+91 54321 09876", lastMsg: "What are your working hours?", time: "1h", status: "ai", unread: 2, avatar: "NJ", tag: "New" },
];

const messages = [
  { id: 1, from: "contact", text: "Hi! I saw your ad on Instagram about automation services. Can you tell me more?", time: "10:32 AM" },
  { id: 2, from: "ai", text: "Hello Priya! 👋 Welcome to Neuraxine AI. We offer complete WhatsApp automation for businesses.\n\nOur services include:\n• 24/7 AI Chatbot\n• Lead Management\n• Appointment Booking\n• Bulk Campaigns\n\nWhich one are you most interested in?", time: "10:32 AM" },
  { id: 3, from: "contact", text: "I'm mainly interested in lead management and the chatbot. What are your prices?", time: "10:35 AM" },
  { id: 4, from: "ai", text: "Great choice! Here are our plans:\n\n📦 Starter - ₹4,999/month\n• 1 WhatsApp number\n• 1,000 conversations\n• Basic AI chatbot\n\n🚀 Growth - ₹12,999/month\n• 3 numbers\n• 10,000 conversations\n• GPT-4 AI + Full CRM\n\nWould you like a FREE demo to see it live? 🎯", time: "10:35 AM" },
  { id: 5, from: "contact", text: "Yes! I'd love a demo. I'm available tomorrow at 2 PM", time: "10:38 AM" },
  { id: 6, from: "ai", text: "Perfect! I've booked your demo for Tomorrow, 2:00 PM ✅\n\nYou'll receive a confirmation and meeting link on this number shortly.\n\nAnything else I can help with?", time: "10:38 AM" },
];

export default function ConversationsPage() {
  const [selected, setSelected] = useState(contacts[0]);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");

  const statusColor: Record<string, string> = {
    ai: "text-neon-green bg-neon-green/10",
    human: "text-blue-400 bg-blue-400/10",
    resolved: "text-white/30 bg-white/5",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header title="Conversations" subtitle="Manage all WhatsApp chats" />

      <div className="flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 64px)" }}>
        {/* Left: Contact list */}
        <div className="w-80 border-r border-white/5 flex flex-col shrink-0">
          {/* Search */}
          <div className="p-4 border-b border-white/5">
            <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl border border-white/8">
              <Search className="w-3.5 h-3.5 text-white/30 shrink-0" />
              <input placeholder="Search conversations..." className="bg-transparent outline-none text-white/60 text-sm placeholder-white/25 flex-1" />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1 p-3 border-b border-white/5">
            {["all", "ai", "human", "resolved"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  filter === f ? "bg-neon-green/10 text-neon-green border border-neon-green/20" : "text-white/40 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Contacts */}
          <div className="flex-1 overflow-y-auto">
            {contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full flex items-start gap-3 p-4 border-b border-white/3 hover:bg-white/3 transition-colors text-left ${
                  selected.id === c.id ? "bg-neon-green/5 border-l-2 border-l-neon-green" : ""
                }`}
              >
                <div className="relative shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-dark-400 flex items-center justify-center">
                    <span className="text-xs font-bold text-white/70">{c.avatar}</span>
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-dark-200 ${
                    c.status === "ai" ? "bg-neon-green" : c.status === "human" ? "bg-blue-400" : "bg-white/20"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-sm font-semibold text-white truncate">{c.name}</span>
                    <span className="text-[10px] text-white/30 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-xs text-white/40 truncate mb-1.5">{c.lastMsg}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColor[c.status]}`}>
                      {c.tag}
                    </span>
                    {c.unread > 0 && (
                      <span className="w-4 h-4 bg-neon-green text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Chat */}
        <div className="flex-1 flex flex-col">
          {/* Chat header */}
          <div className="h-16 px-6 border-b border-white/5 flex items-center justify-between glass-dark">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-dark-400 flex items-center justify-center">
                <span className="text-xs font-bold text-white/70">{selected.avatar}</span>
              </div>
              <div>
                <div className="text-sm font-bold text-white">{selected.name}</div>
                <div className="text-xs text-white/40">{selected.number}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5 ${statusColor[selected.status]}`}>
                {selected.status === "ai" && <Bot className="w-3 h-3" />}
                {selected.status === "human" && <User className="w-3 h-3" />}
                {selected.status === "resolved" && <CheckCircle2 className="w-3 h-3" />}
                {selected.status === "ai" ? "AI Handling" : selected.status === "human" ? "Human Agent" : "Resolved"}
              </span>
              <button className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white border border-white/8">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex ${msg.from === "contact" ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[70%] ${msg.from === "contact" ? "items-start" : "items-end"} flex flex-col gap-1`}>
                  {msg.from === "ai" && (
                    <div className="flex items-center gap-1 mb-1">
                      <Bot className="w-3 h-3 text-neon-green" />
                      <span className="text-[10px] text-neon-green font-medium">AI Assistant</span>
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.from === "contact"
                        ? "bg-dark-400 text-white rounded-tl-sm"
                        : "bg-neon-green/10 border border-neon-green/20 text-white rounded-tr-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-white/25">{msg.time}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/5 glass-dark">
            <div className="flex items-end gap-3">
              <div className="flex-1 glass border border-white/10 rounded-xl px-4 py-3 flex items-end gap-2">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  rows={1}
                  className="flex-1 bg-transparent outline-none text-sm text-white placeholder-white/30 resize-none max-h-32"
                />
                <div className="flex gap-2 pb-0.5">
                  <button className="text-white/30 hover:text-white/60 transition-colors"><Paperclip className="w-4 h-4" /></button>
                  <button className="text-white/30 hover:text-white/60 transition-colors"><Smile className="w-4 h-4" /></button>
                </div>
              </div>
              <button
                className="w-12 h-12 btn-neon rounded-xl flex items-center justify-center shrink-0"
                onClick={() => setMessage("")}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Bot className="w-3 h-3 text-neon-green" />
              <span className="text-xs text-white/30">AI is handling this conversation</span>
              <button className="text-xs text-neon-green hover:text-neon-green/80 ml-2">Take over</button>
            </div>
          </div>
        </div>

        {/* Right panel: Contact info */}
        <div className="w-64 border-l border-white/5 p-4 space-y-4 overflow-y-auto hidden xl:block">
          <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Contact Info</h4>
          <div className="glass-card rounded-xl p-4 space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
              <span className="text-lg font-black text-neon-green">{selected.avatar}</span>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-white">{selected.name}</div>
              <div className="text-xs text-white/40">{selected.number}</div>
            </div>
          </div>

          <div className="space-y-2">
            {[
              { label: "Status", value: selected.tag, icon: Tag },
              { label: "First Contact", value: "May 20, 2025", icon: Clock },
              { label: "Messages", value: "24", icon: CheckCircle2 },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 glass rounded-lg border border-white/5">
                <item.icon className="w-3.5 h-3.5 text-white/30 shrink-0" />
                <div>
                  <div className="text-[10px] text-white/30">{item.label}</div>
                  <div className="text-xs font-medium text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-2.5 btn-neon rounded-xl text-xs font-bold">
            Add to CRM
          </button>
        </div>
      </div>
    </div>
  );
}
