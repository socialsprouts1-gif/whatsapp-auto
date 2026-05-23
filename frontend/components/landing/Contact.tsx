"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, MessageCircle, Mail, Phone } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success("Message sent! We'll contact you within 24 hours.");
    setForm({ name: "", email: "", phone: "", business: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-green/2 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6">
              <MessageCircle className="w-4 h-4 text-neon-green" />
              <span className="text-sm text-neon-green font-medium">Get In Touch</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Ready to <span className="text-gradient-green">Automate</span>?
            </h2>
            <p className="text-lg text-white/50 mb-8">
              Book a free demo and see how Neuraxine AI can transform your WhatsApp into a lead-generating machine.
            </p>

            <div className="space-y-4">
              {[
                { icon: Phone, label: "+91 98765 43210", sub: "Mon–Sat, 9am–7pm" },
                { icon: Mail, label: "hello@neuraxine.ai", sub: "Reply within 24 hours" },
                { icon: MessageCircle, label: "WhatsApp Us", sub: "Instant response via WhatsApp" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 glass-card p-4 rounded-xl">
                  <div className="w-10 h-10 bg-neon-green/10 rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-neon-green" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.label}</div>
                    <div className="text-xs text-white/40">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
              <h3 className="text-xl font-bold text-white">Book a Free Demo</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Rahul Sharma"
                    className="w-full bg-dark-300 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-green/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Business Name</label>
                  <input
                    type="text"
                    required
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                    placeholder="Your Company"
                    className="w-full bg-dark-300 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-green/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="rahul@company.com"
                  className="w-full bg-dark-300 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-green/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full bg-dark-300 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-green/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Tell us about your business</label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you looking to automate?"
                  className="w-full bg-dark-300 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-neon-green/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-neon py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Book Free Demo
                  </>
                )}
              </button>
              <p className="text-xs text-center text-white/30">No spam. We'll reach out within 24 hours.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
