import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth";
import messageRoutes from "./routes/messages";
import contactRoutes from "./routes/contacts";
import campaignRoutes from "./routes/campaigns";
import analyticsRoutes from "./routes/analytics";
import appointmentRoutes from "./routes/appointments";
import whatsappRoutes from "./routes/whatsapp";
import leadRoutes from "./routes/leads";
import automationRoutes from "./routes/automation";
import billingRoutes from "./routes/billing";
import adminRoutes from "./routes/admin";

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Socket.io
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Make io accessible in routes
app.set("io", io);

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));

app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
}));

app.use(compression());
app.use(morgan("combined"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Global rate limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: "Too many requests, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", globalLimiter);

// Auth rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: "Too many authentication attempts, please try again later." },
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
    service: "Neuraxine AI API",
  });
});

// API Routes
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/automation", automationRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/admin", adminRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// Socket.io handlers
io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on("join:business", (businessId: string) => {
    socket.join(`business:${businessId}`);
    console.log(`Socket ${socket.id} joined business:${businessId}`);
  });

  socket.on("join:conversation", (conversationId: string) => {
    socket.join(`conversation:${conversationId}`);
  });

  socket.on("typing:start", (data: { conversationId: string; agentName: string }) => {
    socket.to(`conversation:${data.conversationId}`).emit("typing:start", data);
  });

  socket.on("typing:stop", (data: { conversationId: string }) => {
    socket.to(`conversation:${data.conversationId}`).emit("typing:stop", data);
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║     Neuraxine AI Backend Server      ║
  ╠══════════════════════════════════════╣
  ║  Port:     ${PORT}                       ║
  ║  Env:      ${process.env.NODE_ENV || "development"}               ║
  ║  Status:   Running ✓                 ║
  ╚══════════════════════════════════════╝
  `);
});

export { io };
export default app;
