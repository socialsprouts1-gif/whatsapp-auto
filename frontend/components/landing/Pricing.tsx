"use client";
import { motion } from "framer-motion";
import { CheckCircle, Zap, Star } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/month",
    desc: "Perfect for small businesses getting started with WhatsApp automation.",
    badge: null,
    features: [
      "1 WhatsApp Number",
      "Up to 1,000 conversations/month",
      "AI Chatbot (Basic)",
      "5 Automation Workflows",
      "Lead Management CRM",
      "Broadcast Campaigns",
      "Basic Analytics",
      "Email Support",
    ],
    cta: "Start Free Trial",
    ctaLink: "/signup?plan=starter",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "₹12,999",
    period: "/month",
    desc: "For growing teams that need advanced AI and automation features.",
    badge: "Most Popular",
    features: [
      "3 WhatsApp Numbers",
      "Up to 10,000 conversations/month",
      "AI Chatbot (GPT-4 Powered)",
      "Unlimited Automation Workflows",
      "Full CRM + Pipeline",
      "Appointment Booking",
      "Multi-Agent Support (5 agents)",
      "Advanced Analytics + ROI",
      "Bulk Broadcast + CSV",
      "Priority Support",
    ],
    cta: "Start Free Trial",
    ctaLink: "/signup?plan=growth",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "₹29,999",
    period: "/month",
    desc: "For agencies managing multiple clients and white-label needs.",
    badge: null,
    features: [
      "Unlimited WhatsApp Numbers",
      "Unlimited conversations",
      "Custom AI Training",
      "White-label Dashboard",
      "Unlimited Agents",
      "Client Sub-accounts",
      "API Access",
      "Custom Integrations",
      "Dedicated Account Manager",
      "SLA Support",
    ],
    cta: "Contact Sales",
    ctaLink: "#contact",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/2 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6">
            <Star className="w-4 h-4 text-neon-green" />
            <span className="text-sm text-neon-green font-medium">Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Choose Your <span className="text-gradient-green">Growth Plan</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            14-day free trial on all plans. No credit card required. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-6 flex flex-col transition-all duration-300 ${
                plan.highlighted
                  ? "border-2 border-neon-green/50 bg-neon-green/5"
                  : "glass-card"
              }`}
              style={plan.highlighted ? {
                boxShadow: "0 0 40px rgba(198,255,0,0.15), 0 20px 60px rgba(0,0,0,0.4)"
              } : {}}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-green text-black text-xs font-bold px-4 py-1.5 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-3">
                  <span className={`text-4xl font-black ${plan.highlighted ? "text-neon-green" : "text-white"}`}>
                    {plan.price}
                  </span>
                  <span className="text-white/40 text-sm pb-1">{plan.period}</span>
                </div>
                <p className="text-sm text-white/50">{plan.desc}</p>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlighted ? "text-neon-green" : "text-white/40"}`} />
                    <span className="text-white/70">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.ctaLink}
                className={`w-full py-3.5 rounded-xl text-center text-sm font-bold transition-all duration-300 ${
                  plan.highlighted
                    ? "btn-neon"
                    : "glass border border-white/10 hover:border-neon-green/30 text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-white/30 mt-8"
        >
          All prices in INR. GST applicable. Enterprise plans available on request.
        </motion.p>
      </div>
    </section>
  );
}
