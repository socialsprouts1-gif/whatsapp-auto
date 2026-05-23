import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Neuraxine AI – Never Miss A Lead Again",
  description:
    "AI-powered WhatsApp automation platform. Automate lead follow-ups, customer support, and conversational marketing with the power of AI.",
  keywords: ["whatsapp automation", "ai chatbot", "lead generation", "crm", "whatsapp marketing"],
  openGraph: {
    title: "Neuraxine AI",
    description: "AI-powered WhatsApp Automation SaaS",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#050505] text-white min-h-screen">
        {children}
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: "rgba(17,17,17,0.95)",
              border: "1px solid rgba(198,255,0,0.2)",
              color: "#fff",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
