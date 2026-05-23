import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import axios from "axios";
import { authenticate, AuthRequest } from "../middleware/auth";
import { AIService } from "../services/aiService";

const router = Router();
const prisma = new PrismaClient();
const aiService = new AIService();

const WHATSAPP_API_VERSION = "v21.0";
const WHATSAPP_API_BASE = `https://graph.facebook.com/${WHATSAPP_API_VERSION}`;

// GET /api/whatsapp/webhook — Meta webhook verification
router.get("/webhook", (req: Request, res: Response) => {
  const verifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN || "neuraxine_verify_token";
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === verifyToken) {
    console.log("WhatsApp webhook verified");
    return res.status(200).send(challenge);
  }
  res.status(403).json({ error: "Forbidden" });
});

// POST /api/whatsapp/webhook — Receive messages
router.post("/webhook", async (req: Request, res: Response) => {
  try {
    res.status(200).send("OK"); // Acknowledge immediately

    const body = req.body;
    if (body.object !== "whatsapp_business_account") return;

    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        if (change.field !== "messages") continue;

        const value = change.value;
        const phoneNumberId = value.metadata?.phone_number_id;

        // Find WhatsApp account
        const waAccount = await prisma.whatsAppAccount.findUnique({
          where: { phoneNumberId },
          include: { business: { include: { aiSettings: true } } },
        });

        if (!waAccount) continue;

        for (const message of value.messages || []) {
          await processIncomingMessage(message, waAccount, value.contacts?.[0]);
        }

        // Handle status updates
        for (const status of value.statuses || []) {
          await updateMessageStatus(status);
        }
      }
    }
  } catch (err) {
    console.error("Webhook error:", err);
  }
});

async function processIncomingMessage(message: any, waAccount: any, contact: any) {
  try {
    const phone = message.from;
    const content = message.text?.body || message.caption || "[Media]";

    // Find or create contact
    let dbContact = await prisma.contact.findUnique({
      where: { businessId_phone: { businessId: waAccount.businessId, phone } },
    });

    if (!dbContact) {
      dbContact = await prisma.contact.create({
        data: {
          businessId: waAccount.businessId,
          name: contact?.profile?.name || phone,
          phone,
        },
      });
    }

    // Find or create conversation
    let conversation = await prisma.conversation.findFirst({
      where: {
        businessId: waAccount.businessId,
        contactId: dbContact.id,
        status: "ACTIVE",
      },
    });

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          businessId: waAccount.businessId,
          contactId: dbContact.id,
          whatsappAccountId: waAccount.id,
          aiEnabled: true,
        },
      });
    }

    // Save message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        whatsappMsgId: message.id,
        from: "CONTACT",
        content,
        type: message.type?.toUpperCase() || "TEXT",
        status: "DELIVERED",
        sentAt: new Date(parseInt(message.timestamp) * 1000),
      },
    });

    // Update conversation
    await prisma.conversation.update({
      where: { id: conversation.id },
      data: {
        lastMessageAt: new Date(),
        unreadCount: { increment: 1 },
      },
    });

    // Update account stats
    await prisma.whatsAppAccount.update({
      where: { id: waAccount.id },
      data: { messagesReceived: { increment: 1 } },
    });

    // AI Response if enabled
    if (conversation.aiEnabled && waAccount.business.aiSettings?.enabled) {
      const recentMessages = await prisma.message.findMany({
        where: { conversationId: conversation.id },
        orderBy: { createdAt: "desc" },
        take: 10,
      });

      const aiResponse = await aiService.generateResponse(
        content,
        recentMessages.reverse(),
        waAccount.business.aiSettings
      );

      if (aiResponse) {
        await sendWhatsAppMessage(phone, aiResponse, waAccount);

        await prisma.message.create({
          data: {
            conversationId: conversation.id,
            from: "AI",
            content: aiResponse,
            type: "TEXT",
            isAI: true,
            status: "SENT",
          },
        });
      }
    }
  } catch (err) {
    console.error("Error processing message:", err);
  }
}

async function sendWhatsAppMessage(to: string, message: string, waAccount: any) {
  try {
    await axios.post(
      `${WHATSAPP_API_BASE}/${waAccount.phoneNumberId}/messages`,
      {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to,
        type: "text",
        text: { body: message },
      },
      {
        headers: {
          Authorization: `Bearer ${waAccount.accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    await prisma.whatsAppAccount.update({
      where: { id: waAccount.id },
      data: { messagesSent: { increment: 1 } },
    });
  } catch (err: any) {
    console.error("Failed to send WhatsApp message:", err.response?.data || err.message);
  }
}

async function updateMessageStatus(status: any) {
  try {
    const statusMap: Record<string, string> = {
      sent: "SENT",
      delivered: "DELIVERED",
      read: "READ",
      failed: "FAILED",
    };

    await prisma.message.updateMany({
      where: { whatsappMsgId: status.id },
      data: {
        status: statusMap[status.status] as any,
        ...(status.status === "delivered" && { deliveredAt: new Date() }),
        ...(status.status === "read" && { readAt: new Date() }),
      },
    });
  } catch (err) {
    console.error("Status update error:", err);
  }
}

// POST /api/whatsapp/send — Send message manually
router.post("/send", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { to, message, conversationId, accountId } = req.body;

    const waAccount = await prisma.whatsAppAccount.findFirst({
      where: { id: accountId, businessId: req.user!.businessId },
    });

    if (!waAccount) {
      return res.status(404).json({ error: "WhatsApp account not found" });
    }

    await sendWhatsAppMessage(to, message, waAccount);

    if (conversationId) {
      await prisma.message.create({
        data: {
          conversationId,
          from: "AGENT",
          content: message,
          type: "TEXT",
          status: "SENT",
        },
      });
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to send message" });
  }
});

// GET /api/whatsapp/accounts — List connected accounts
router.get("/accounts", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const accounts = await prisma.whatsAppAccount.findMany({
      where: { businessId: req.user!.businessId },
      select: {
        id: true,
        phoneNumber: true,
        displayName: true,
        status: true,
        messagesSent: true,
        messagesReceived: true,
        createdAt: true,
      },
    });
    res.json({ accounts });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch accounts" });
  }
});

// POST /api/whatsapp/accounts — Connect new account
router.post("/accounts", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { phoneNumber, phoneNumberId, accessToken, displayName } = req.body;

    const account = await prisma.whatsAppAccount.create({
      data: {
        businessId: req.user!.businessId!,
        phoneNumber,
        phoneNumberId,
        accessToken,
        displayName,
        status: "CONNECTED",
      },
    });

    res.status(201).json({ account });
  } catch (err) {
    res.status(500).json({ error: "Failed to connect account" });
  }
});

export default router;
