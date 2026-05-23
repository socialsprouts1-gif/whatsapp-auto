"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { Calendar, Clock, CheckCircle2, XCircle, User, Plus, Bell, Video } from "lucide-react";

const appointments = [
  { id: 1, name: "Priya Mehta", type: "Demo Call", date: "Today, 2:00 PM", duration: "30 min", status: "upcoming", avatar: "PM", via: "WhatsApp" },
  { id: 2, name: "Arjun Patel", type: "Discovery Call", date: "Today, 4:30 PM", duration: "45 min", status: "upcoming", avatar: "AP", via: "Zoom" },
  { id: 3, name: "Sanya Gupta", type: "Onboarding", date: "Tomorrow, 10:00 AM", duration: "60 min", status: "confirmed", avatar: "SG", via: "Google Meet" },
  { id: 4, name: "Vikram Singh", type: "Follow-up", date: "May 25, 3:00 PM", duration: "30 min", status: "confirmed", avatar: "VS", via: "WhatsApp" },
  { id: 5, name: "Neha Joshi", type: "Demo Call", date: "May 22, 11:00 AM", duration: "30 min", status: "completed", avatar: "NJ", via: "Zoom" },
  { id: 6, name: "Rahul Kumar", type: "Discovery Call", date: "May 21, 2:00 PM", duration: "45 min", status: "cancelled", avatar: "RK", via: "Phone" },
];

const statusConfig: Record<string, { color: string; icon: any }> = {
  upcoming: { color: "text-blue-400 bg-blue-400/10 border-blue-400/20", icon: Clock },
  confirmed: { color: "text-neon-green bg-neon-green/10 border-neon-green/20", icon: CheckCircle2 },
  completed: { color: "text-white/40 bg-white/5 border-white/10", icon: CheckCircle2 },
  cancelled: { color: "text-red-400 bg-red-400/10 border-red-400/20", icon: XCircle },
};

const todaySlots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "12:00 PM", available: true },
  { time: "2:00 PM", available: false },
  { time: "3:00 PM", available: true },
  { time: "4:30 PM", available: false },
  { time: "5:00 PM", available: true },
];

export default function AppointmentsPage() {
  return (
    <div className="min-h-screen">
      <Header title="Appointments" subtitle="Booking & calendar management" />
      <div className="p-6 space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Today's Appointments", value: "4", icon: Calendar, color: "text-neon-green", bg: "bg-neon-green/10" },
            { label: "This Week", value: "18", icon: Clock, color: "text-blue-400", bg: "bg-blue-500/10" },
            { label: "Completion Rate", value: "94%", icon: CheckCircle2, color: "text-purple-400", bg: "bg-purple-500/10" },
            { label: "No-Show Rate", value: "6%", icon: XCircle, color: "text-orange-400", bg: "bg-orange-500/10" },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card rounded-xl p-5">
              <div className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} style={{ width: 18, height: 18 }} />
              </div>
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Appointments List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">All Appointments</h3>
              <button className="btn-neon px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2">
                <Plus className="w-4 h-4" /> Book Appointment
              </button>
            </div>
            <div className="space-y-3">
              {appointments.map((apt, i) => {
                const s = statusConfig[apt.status];
                return (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="glass-card rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-dark-400 flex items-center justify-center shrink-0">
                      <span className="text-xs font-bold text-white/70">{apt.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-semibold text-white">{apt.name}</span>
                        <span className="text-xs text-white/40">·</span>
                        <span className="text-xs text-white/40">{apt.type}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-white/40">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{apt.date}</span>
                        <span>{apt.duration}</span>
                        <span>{apt.via}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium flex items-center gap-1 ${s.color}`}>
                        <s.icon className="w-3 h-3" />
                        {apt.status}
                      </span>
                      {apt.status === "upcoming" && (
                        <button className="w-8 h-8 bg-neon-green/10 text-neon-green rounded-lg flex items-center justify-center hover:bg-neon-green/20 transition-colors">
                          <Bell className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Today's Slots</h3>
            <div className="glass-card rounded-xl p-4 space-y-2">
              {todaySlots.map((slot, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    slot.available ? "bg-dark-300 hover:bg-dark-400 cursor-pointer" : "bg-neon-green/5 border border-neon-green/10"
                  } transition-colors`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${slot.available ? "bg-white/20" : "bg-neon-green"}`} />
                    <span className="text-sm text-white/70 font-mono">{slot.time}</span>
                  </div>
                  <span className={`text-xs font-medium ${slot.available ? "text-white/30" : "text-neon-green"}`}>
                    {slot.available ? "Open" : "Booked"}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="glass-card rounded-xl p-4">
              <h4 className="text-sm font-bold text-white mb-3">Booking Link</h4>
              <div className="bg-dark-300 rounded-lg p-3 text-xs text-white/40 font-mono break-all">
                neuraxine.ai/book/rahul-sharma
              </div>
              <button className="w-full mt-3 py-2.5 btn-neon rounded-lg text-xs font-bold">
                Copy Booking Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
