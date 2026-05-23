"use client";
import { motion } from "framer-motion";
import {
  Bot, Zap, MessageCircle, BarChart3, Users, Calendar,
  Shield, Workflow, Bell, Globe, Target, TrendingUp
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Chatbot",
    desc: "GPT-4 powered conversations that understand context, qualify leads, and respond like a human — 24/7 without breaks.",
    color: "from-neon-green/20 to-transparent",
    glow: "rgba(198,255,0,0.2)",
  },
  {
    icon: Workflow,
    title: "Visual Automation Builder",
    desc: "Drag-and-drop workflow builder. Create complex automation sequences with triggers, delays, and conditional logic.",
    color: "from-blue-500/20 to-transparent",
    glow: "rgba(59,130,246,0.2)",
  },
  {
    icon: Users,
    title: "Built-in CRM",
    desc: "Full CRM with pipeline stages, lead scoring, tags, notes, and team assignment — all inside one platform.",
    color: "from-purple-500/20 to-transparent",
    glow: "rgba(168,85,247,0.2)",
  },
  {
    icon: MessageCircle,
    title: "Bulk Broadcast",
    desc: "Send personalized campaigns to thousands of contacts. CSV upload, smart scheduling, and delivery analytics.",
    color: "from-orange-500/20 to-transparent",
    glow: "rgba(249,115,22,0.2)",
  },
  {
    icon: Calendar,
    title: "Appointment Booking",
    desc: "AI confirms bookings, sends reminders, and manages your calendar — zero manual effort required.",
    color: "from-pink-500/20 to-transparent",
    glow: "rgba(236,72,153,0.2)",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    desc: "Real-time dashboards showing lead conversion, response time, campaign ROI, and revenue attribution.",
    color: "from-cyan-500/20 to-transparent",
    glow: "rgba(6,182,212,0.2)",
  },
  {
    icon: Users,
    title: "Multi-Agent Support",
    desc: "Seamlessly hand off to human agents, track performance, and collaborate with internal notes.",
    color: "from-emerald-500/20 to-transparent",
    glow: "rgba(16,185,129,0.2)",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    desc: "End-to-end encryption, role-based access, audit logs, and Meta WhatsApp Business API compliance.",
    color: "from-red-500/20 to-transparent",
    glow: "rgba(239,68,68,0.2)",
  },
  {
    icon: Globe,
    title: "Multi-Number Support",
    desc: "Manage multiple WhatsApp numbers from one dashboard. Perfect for agencies and large businesses.",
    color: "from-yellow-500/20 to-transparent",
    glow: "rgba(234,179,8,0.2)",
  },
  {
    icon: Target,
    title: "Lead Qualification",
    desc: "AI scores leads automatically, asks the right questions, and routes hot leads to your sales team instantly.",
    color: "from-neon-green/15 to-transparent",
    glow: "rgba(198,255,0,0.15)",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    desc: "Automated follow-up sequences, appointment reminders, and re-engagement campaigns on autopilot.",
    color: "from-indigo-500/20 to-transparent",
    glow: "rgba(99,102,241,0.2)",
  },
  {
    icon: TrendingUp,
    title: "Revenue Tracking",
    desc: "Track deals, conversions, and revenue directly tied to WhatsApp conversations and campaigns.",
    color: "from-teal-500/20 to-transparent",
    glow: "rgba(20,184,166,0.2)",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6">
            <Zap className="w-4 h-4 text-neon-green" />
            <span className="text-sm text-neon-green font-medium">Everything In One Platform</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Built For Growth.<br />
            <span className="text-gradient-green">Powered by AI.</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Every tool you need to automate WhatsApp, convert leads, and scale your business — no code required.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card rounded-xl p-5 group cursor-default transition-all duration-300 hover:border-white/15"
              style={{
                boxShadow: `0 0 0 0 ${feature.glow}`,
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${feature.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0 0 ${feature.glow}`;
              }}
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-white mb-2 text-sm">{feature.title}</h3>
              <p className="text-xs text-white/45 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
