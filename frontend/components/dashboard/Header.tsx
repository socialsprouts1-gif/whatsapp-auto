"use client";
import { motion } from "framer-motion";
import { Bell, Search, Moon, Sun, MessageCircle, Plus } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const [notifications] = useState(3);

  return (
    <header className="h-16 glass-dark border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        <h1 className="text-lg font-bold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-white/40">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 glass px-3 py-2 rounded-lg border border-white/8 text-white/40 text-sm w-52">
          <Search className="w-3.5 h-3.5 shrink-0" />
          <input
            placeholder="Search..."
            className="bg-transparent outline-none text-white/60 placeholder-white/30 text-xs flex-1"
          />
          <kbd className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10">⌘K</kbd>
        </div>

        {/* Quick action */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-neon px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Campaign</span>
        </motion.button>

        {/* Notifications */}
        <button className="relative w-9 h-9 glass rounded-lg flex items-center justify-center border border-white/8 text-white/50 hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-green text-black text-[9px] font-bold rounded-full flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-lg bg-neon-green/10 border border-neon-green/20 flex items-center justify-center cursor-pointer hover:border-neon-green/40 transition-colors">
          <span className="text-xs font-bold text-neon-green">RS</span>
        </div>
      </div>
    </header>
  );
}
