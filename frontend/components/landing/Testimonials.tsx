"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Founder, EduPro Institute",
    avatar: "RS",
    rating: 5,
    text: "Neuraxine AI transformed our admission process completely. We went from manually following up 500 leads to having AI handle everything automatically. Our conversion rate jumped from 12% to 38% in just 2 months.",
  },
  {
    name: "Priya Mehta",
    role: "Marketing Head, TechCorp",
    avatar: "PM",
    rating: 5,
    text: "The AI chatbot feels so human-like, our customers can't tell the difference. We're handling 10x more inquiries with the same team size. The ROI on this tool is insane — easily 20x our investment.",
  },
  {
    name: "Arjun Patel",
    role: "CEO, RealEstate Pro",
    avatar: "AP",
    rating: 5,
    text: "Finally a WhatsApp tool that actually works as advertised. The automation flows saved us 40 hours/week of manual follow-ups. Our agents now only deal with hot leads who are ready to close.",
  },
  {
    name: "Sanya Gupta",
    role: "Owner, Wellness Studio",
    avatar: "SG",
    rating: 5,
    text: "Appointment booking was a nightmare before Neuraxine. Now clients book themselves, get automated reminders, and we've reduced no-shows by 70%. Best investment I've made for my business.",
  },
  {
    name: "Vikram Singh",
    role: "Growth Manager, D2C Brand",
    avatar: "VS",
    rating: 5,
    text: "Bulk broadcasts with 95% open rates vs email's 15%? That alone was worth it. But the AI follow-up sequences that nurture leads post-broadcast? That's next level.",
  },
  {
    name: "Neha Joshi",
    role: "Agency Director, DigitalFirst",
    avatar: "NJ",
    rating: 5,
    text: "We manage 30+ client accounts on Neuraxine's Agency plan. The white-label dashboard and sub-accounts make us look incredibly professional. Our clients love the analytics reports.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-neon-green/20 mb-6">
            <Star className="w-4 h-4 text-neon-green fill-neon-green" />
            <span className="text-sm text-neon-green font-medium">500+ Happy Clients</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Loved By <span className="text-gradient-green">Businesses</span>
            <br />Across India
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-xl p-6 relative group"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-neon-green/10 group-hover:text-neon-green/20 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-neon-green fill-neon-green" />
                ))}
              </div>

              <p className="text-sm text-white/65 leading-relaxed mb-6">{t.text}</p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-neon-green">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
