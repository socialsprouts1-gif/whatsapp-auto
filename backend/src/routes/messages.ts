import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/messages/conversations
router.get("/conversations", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status, page = "1", limit = "20" } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { businessId: req.user!.businessId };
    if (status) where.status = status;

    const [conversations, total] = await Promise.all([
      prisma.conversation.findMany({
        where,
        include: {
          contact: { select: { id: true, name: true, phone: true, avatar: true } },
          messages: {
            orderBy: { createdAt: "desc" },
            take: 1,
          },
          assignedTo: {
            include: { user: { select: { name: true, avatar: true } } },
          },
        },
        orderBy: { lastMessageAt: "desc" },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.conversation.count({ where }),
    ]);

    res.json({
      conversations,
      pagination: {
        total,
        page: parseInt(page as string),
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
});

// GET /api/messages/conversations/:id/messages
router.get("/conversations/:id/messages", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { cursor, limit = "50" } = req.query;

    const conversation = await prisma.conversation.findFirst({
      where: { id, businessId: req.user!.businessId },
    });

    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }

    const where: any = { conversationId: id };
    if (cursor) where.id = { lt: cursor as string };

    const messages = await prisma.message.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: parseInt(limit as string),
    });

    // Mark as read
    await prisma.conversation.update({
      where: { id },
      data: { unreadCount: 0 },
    });

    res.json({ messages: messages.reverse() });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// POST /api/messages/conversations/:id/messages
router.post("/conversations/:id/messages", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { content, type = "TEXT" } = req.body;

    const conversation = await prisma.conversation.findFirst({
      where: { id, businessId: req.user!.businessId },
      include: {
        whatsappAccount: true,
        contact: true,
      },
    });

    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }

    const message = await prisma.message.create({
      data: {
        conversationId: id,
        from: "AGENT",
        content,
        type: type as any,
        status: "SENT",
      },
    });

    await prisma.conversation.update({
      where: { id },
      data: { lastMessageAt: new Date() },
    });

    // Emit via Socket.io
    const io = req.app.get("io");
    io?.to(`conversation:${id}`).emit("message:new", message);
    io?.to(`business:${req.user!.businessId}`).emit("conversation:updated", { id });

    res.status(201).json({ message });
  } catch (err) {
    res.status(500).json({ error: "Failed to send message" });
  }
});

// PATCH /api/messages/conversations/:id — Update conversation
router.patch("/conversations/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, assignedToId, aiEnabled } = req.body;

    const conversation = await prisma.conversation.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(assignedToId !== undefined && { assignedToId }),
        ...(aiEnabled !== undefined && { aiEnabled }),
      },
    });

    res.json({ conversation });
  } catch (err) {
    res.status(500).json({ error: "Failed to update conversation" });
  }
});

export default router;
