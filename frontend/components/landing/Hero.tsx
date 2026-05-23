"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle, Bot, Zap, TrendingUp, CheckCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  "Instant Auto Reply System",
  "24/7 Customer Inquiry Handling",
  "Automated Lead Follow-ups",
  "WhatsApp Chatbot Integration",
  "Admission/Lead Management",
  "Appointment Booking Automation",
  "Automated Reminder Messages",
  "Customer Support Automation",
  "AI-Powered Human-like Replies",
  "Broadcast & Bulk Messaging",
  "CRM Integration",
  "Payment & Order Updates",
  "Multi-Agent WhatsApp Support",
  "Lead Qualification Automation",
  "FAQ Auto Response System",
  "WhatsApp Marketing Automation",
  "Contact Form to WhatsApp Integration",
  "Analytics & Chat Tracking",
  "Reduced Manual Workload",
  "Increased Lead Conversion",
];

const floatingMessages = [
  { text: "Hey! I'd like to know about your pricing 💬", side: "left", delay: 0, color: "bg-dark-300" },
  { text: "Sure! Our Starter plan is ₹4,999/mo. Would you like a demo? 🤖", side: "right", delay: 0.5, color: "bg-neon-green/10 border border-neon-green/20" },
  { text: "Yes! Book me for tomorrow at 2PM please ✅", side: "left", delay: 1.0, color: "bg-dark-300" },
  { text: "Done! Appointment confirmed for tomorrow at 2:00 PM 🎯", side: "right", delay: 1.5, color: "bg-neon-green/10 border border-neon-green/20" },
];

const stats = [
  { value: "10x", label: "Faster Response", icon: Zap },
  { value: "94%", label: "Lead Conversion", icon: TrendingUp },
  { value: "24/7", label: "AI Always On", icon: Bot },
  { value: "500+", label: "Happy Clients", icon: MessageCircle },
];

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-neon-green/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.1, 0.6, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const [currentService, setCurrentService] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 bg-hero-gradient" />
      <ParticleField />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-green/3 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              <span className="text-sm text-neon-green font-medium">AI-Powered WhatsApp Automation</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            >
              <span className="text-white">Never Miss</span>
              <br />
              <span className="text-white">A </span>
              <span className="text-gradient-green">Lead</span>
              <br />
              <span className="text-white">Again.</span>
            </motion.h1>

            {/* Subheadline with rotating service */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <p className="text-lg text-white/50 mb-3">Automate your growth with:</p>
              <div className="h-8 overflow-hidden">
                <motion.p
                  key={currentService}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-lg font-semibold text-neon-green flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  {services[currentService]}
                </motion.p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link
                href="/signup"
                className="btn-neon flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold group"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#demo"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold glass border border-white/10 hover:border-neon-green/30 transition-all duration-300 group"
              >
                <MessageCircle className="w-4 h-4 text-neon-green" />
                Book a Demo
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-black text-neon-green">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating WhatsApp UI */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Phone mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="relative w-80 floating"
            >
              {/* Phone frame */}
              <div className="relative glass-card rounded-[2.5rem] p-3 border border-neon-green/15 shadow-2xl"
                style={{ boxShadow: "0 0 60px rgba(198,255,0,0.1), 0 40px 80px rgba(0,0,0,0.6)" }}>

                {/* Status bar */}
                <div className="bg-dark-200 rounded-[2rem] overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-dark-300">
                    <div className="w-8 h-8 rounded-full bg-neon-green/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-neon-green" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Neuraxine Bot</div>
                      <div className="text-[10px] text-neon-green flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                        AI Active
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="p-4 space-y-3 bg-[#0a0a0a] min-h-[320px]">
                    {floatingMessages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: msg.side === "left" ? -20 : 20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.4, delay: 1 + msg.delay }}
                        className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] px-3 py-2 rounded-xl text-xs text-white leading-relaxed ${msg.color}`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing indicator */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 3.5 }}
                      className="flex justify-end"
                    >
                      <div className="glass px-3 py-2 rounded-xl border border-neon-green/20 flex gap-1 items-center">
                        {[0, 0.2, 0.4].map((d, i) => (
                          <motion.div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-neon-green"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 0.6, delay: d, repeat: Infinity }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Floating stat cards around phone */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -left-24 top-8 glass-card px-4 py-3 rounded-xl border border-neon-green/20 w-36"
                style={{ animation: "float 4s ease-in-out infinite 0.5s" }}
              >
                <div className="text-xs text-white/50 mb-1">Leads Today</div>
                <div className="text-2xl font-black text-neon-green">+124</div>
                <div className="text-xs text-neon-green/60 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> +32% today
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute -right-28 top-20 glass-card px-4 py-3 rounded-xl border border-neon-green/20 w-40"
                style={{ animation: "float 5s ease-in-out infinite 1s" }}
              >
                <div className="text-xs text-white/50 mb-1">AI Response Rate</div>
                <div className="text-2xl font-black text-neon-green">98.7%</div>
                <div className="w-full bg-dark-400 rounded-full h-1 mt-2">
                  <div className="bg-neon-green h-1 rounded-full w-[98%] neon-glow-sm" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-6 -left-16 glass-card px-4 py-3 rounded-xl border border-neon-green/20 w-44"
                style={{ animation: "float 4.5s ease-in-out infinite 2s" }}
              >
                <div className="text-xs text-white/50 mb-1">Revenue This Month</div>
                <div className="text-2xl font-black text-white">₹2.4L</div>
                <div className="text-xs text-neon-green flex items-center gap-1 mt-1">
                  <CheckCircle className="w-3 h-3" /> +18% vs last month
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Services ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 pt-8 border-t border-white/5"
        >
          <p className="text-center text-xs text-white/30 mb-6 uppercase tracking-widest">Everything you need to automate WhatsApp</p>
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -2400] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex gap-6 whitespace-nowrap"
            >
              {[...services, ...services].map((service, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-white/5 text-sm text-white/50 shrink-0"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green shrink-0" />
                  {service}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
