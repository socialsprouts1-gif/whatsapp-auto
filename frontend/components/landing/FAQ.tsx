"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "How does Neuraxine AI connect to WhatsApp?",
    a: "We use the official Meta WhatsApp Business Cloud API. You simply connect your WhatsApp Business account through our dashboard, and we handle all the technical setup. No unofficial tools or risk of bans.",
  },
  {
    q: "Can the AI actually handle complex conversations?",
    a: "Yes! We use GPT-4 with custom training on your business data. The AI understands context across multiple messages, handles FAQs, qualifies leads, books appointments, and escalates to humans when needed.",
  },
  {
    q: "What happens when the AI can't handle a query?",
    a: "When the AI detects complex queries or frustrated customers, it automatically escalates to a human agent with full context of the conversation. You get notified instantly and can take over seamlessly.",
  },
  {
    q: "How is this different from other WhatsApp tools?",
    a: "Most tools just send bulk messages. Neuraxine AI combines GPT-4 powered conversations, visual automation flows, built-in CRM, appointment booking, and analytics in one platform — built specifically for lead conversion.",
  },
  {
    q: "Is there a risk of my WhatsApp number getting banned?",
    a: "No. We use the official Meta WhatsApp Cloud API which is 100% compliant. We also have built-in spam detection and rate limiting to keep your account in good standing.",
  },
  {
    q: "Can I use my existing WhatsApp Business number?",
    a: "Yes, you can migrate your existing WhatsApp Business number to our platform. The process takes 15-30 minutes and we provide full support throughout.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes! All plans include a 14-day free trial with full access to all features. No credit card required. You can test everything before committing.",
  },
  {
    q: "Can I train the AI on my specific business knowledge?",
    a: "Absolutely. Our AI Training Panel lets you upload your product catalog, FAQs, pricing, policies, and any custom knowledge. The AI learns your business and responds accordingly.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6">
            <HelpCircle className="w-4 h-4 text-neon-green" />
            <span className="text-sm text-neon-green font-medium">Frequently Asked Questions</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Got <span className="text-gradient-green">Questions?</span>
          </h2>
          <p className="text-white/50">Everything you need to know about Neuraxine AI.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`glass-card rounded-xl overflow-hidden transition-all duration-300 ${
                open === i ? "border-neon-green/20" : "border-white/5"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-white pr-4 text-sm">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-neon-green shrink-0 transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 text-sm text-white/55 leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
