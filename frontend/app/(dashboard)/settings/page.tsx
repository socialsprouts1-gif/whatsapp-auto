"use client";
import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import { useState } from "react";
import { Save, Bell, Shield, Phone, Palette, Users, Bot, Globe, Key } from "lucide-react";
import { toast } from "sonner";

const tabs = [
  { id: "general", label: "General", icon: Globe },
  { id: "whatsapp", label: "WhatsApp", icon: Phone },
  { id: "ai", label: "AI Settings", icon: Bot },
  { id: "team", label: "Team", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
  <button
    onClick={() => onChange(!value)}
    className={`w-11 h-6 rounded-full transition-all duration-300 relative ${value ? "bg-neon-green" : "bg-dark-400"}`}
  >
    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 ${value ? "left-6" : "left-1"}`} />
  </button>
);

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState({
    businessName: "Rahul's Business",
    email: "rahul@company.com",
    timezone: "Asia/Kolkata",
    language: "en",
    aiEnabled: true,
    aiModel: "gpt-4",
    autoReply: true,
    escalation: true,
    emailNotif: true,
    smsNotif: false,
    pushNotif: true,
    twoFactor: false,
    apiKey: "sk-xxxxxxxxxxxxxxxxxxxxxxxx",
  });

  const save = () => toast.success("Settings saved successfully!");

  return (
    <div className="min-h-screen">
      <Header title="Settings" subtitle="Configure your Neuraxine AI workspace" />
      <div className="p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Tabs */}
          <div className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                  activeTab === tab.id
                    ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* General */}
              {activeTab === "general" && (
                <div className="glass-card rounded-2xl p-6 space-y-5">
                  <h3 className="text-base font-bold text-white">General Settings</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-white/50 mb-1.5 block">Business Name</label>
                      <input
                        value={settings.businessName}
                        onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1.5 block">Email Address</label>
                      <input
                        value={settings.email}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1.5 block">Timezone</label>
                      <select
                        value={settings.timezone}
                        onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                      >
                        <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">America/New_York (EST)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-white/50 mb-1.5 block">Language</label>
                      <select
                        value={settings.language}
                        onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                      >
                        <option value="en">English</option>
                        <option value="hi">Hindi</option>
                        <option value="mr">Marathi</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* WhatsApp */}
              {activeTab === "whatsapp" && (
                <div className="space-y-4">
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-base font-bold text-white mb-5">WhatsApp Configuration</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-white/50 mb-1.5 block">WhatsApp Business Number</label>
                        <div className="flex gap-3">
                          <input
                            placeholder="+91 98765 43210"
                            className="flex-1 bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                          />
                          <button className="btn-neon px-4 rounded-xl text-sm font-semibold">Connect</button>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-white/50 mb-1.5 block">Meta Access Token</label>
                        <input
                          type="password"
                          placeholder="EAAxxxxxxxxxxxxxxxx"
                          className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-white/50 mb-1.5 block">Phone Number ID</label>
                        <input
                          placeholder="1234567890123456"
                          className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-sm font-bold text-white mb-4">Connected Numbers</h3>
                    <div className="space-y-3">
                      {[{ num: "+91 98765 43210", name: "Main Business", status: "active" }].map((n, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-dark-300 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                            <div>
                              <div className="text-sm font-medium text-white">{n.num}</div>
                              <div className="text-xs text-white/40">{n.name}</div>
                            </div>
                          </div>
                          <span className="text-xs text-neon-green bg-neon-green/10 px-2 py-1 rounded-full border border-neon-green/20">Active</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* AI Settings */}
              {activeTab === "ai" && (
                <div className="glass-card rounded-2xl p-6 space-y-5">
                  <h3 className="text-base font-bold text-white">AI Configuration</h3>
                  {[
                    { label: "Enable AI Auto-Reply", desc: "AI responds to all incoming messages automatically", key: "aiEnabled" },
                    { label: "Smart Escalation", desc: "Auto-transfer to human when AI can't handle", key: "escalation" },
                    { label: "AI Auto-Reply", desc: "Auto-reply when no agent is available", key: "autoReply" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-3 border-b border-white/5">
                      <div>
                        <div className="text-sm font-medium text-white">{item.label}</div>
                        <div className="text-xs text-white/40 mt-0.5">{item.desc}</div>
                      </div>
                      <Toggle
                        value={(settings as any)[item.key]}
                        onChange={(v) => setSettings({ ...settings, [item.key]: v })}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">AI Model</label>
                    <select
                      value={settings.aiModel}
                      onChange={(e) => setSettings({ ...settings, aiModel: e.target.value })}
                      className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors"
                    >
                      <option value="gpt-4">GPT-4 (Recommended)</option>
                      <option value="gpt-4-turbo">GPT-4 Turbo</option>
                      <option value="gpt-3.5-turbo">GPT-3.5 Turbo (Faster)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">OpenAI API Key</label>
                    <div className="relative">
                      <input
                        type="password"
                        value={settings.apiKey}
                        onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
                        className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors pr-12"
                      />
                      <Key className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">AI System Prompt</label>
                    <textarea
                      rows={4}
                      placeholder="You are a helpful business assistant for [Business Name]. You help customers with inquiries, qualification, and booking appointments..."
                      className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-neon-green/50 transition-colors resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === "notifications" && (
                <div className="glass-card rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-white">Notification Preferences</h3>
                  {[
                    { label: "Email Notifications", desc: "Receive important updates via email", key: "emailNotif" },
                    { label: "SMS Notifications", desc: "Get urgent alerts via SMS", key: "smsNotif" },
                    { label: "Push Notifications", desc: "Browser push notifications", key: "pushNotif" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between py-3 border-b border-white/5">
                      <div>
                        <div className="text-sm font-medium text-white">{item.label}</div>
                        <div className="text-xs text-white/40 mt-0.5">{item.desc}</div>
                      </div>
                      <Toggle
                        value={(settings as any)[item.key]}
                        onChange={(v) => setSettings({ ...settings, [item.key]: v })}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Security */}
              {activeTab === "security" && (
                <div className="space-y-4">
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-base font-bold text-white mb-4">Security Settings</h3>
                    <div className="flex items-center justify-between py-3 border-b border-white/5">
                      <div>
                        <div className="text-sm font-medium text-white">Two-Factor Authentication</div>
                        <div className="text-xs text-white/40 mt-0.5">Add an extra layer of security to your account</div>
                      </div>
                      <Toggle value={settings.twoFactor} onChange={(v) => setSettings({ ...settings, twoFactor: v })} />
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-6">
                    <h3 className="text-sm font-bold text-white mb-4">Change Password</h3>
                    <div className="space-y-3">
                      {["Current Password", "New Password", "Confirm Password"].map((label) => (
                        <div key={label}>
                          <label className="text-xs text-white/50 mb-1.5 block">{label}</label>
                          <input type="password" placeholder="••••••••" className="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-green/50 transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end mt-4">
                <button onClick={save} className="btn-neon px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
