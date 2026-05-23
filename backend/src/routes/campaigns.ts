import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";
import axios from "axios";

const router = Router();
const prisma = new PrismaClient();

// GET /api/campaigns
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status, page = "1", limit = "20" } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { businessId: req.user!.businessId };
    if (status) where.status = status;

    const [campaigns, total] = await Promise.all([
      prisma.campaign.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: parseInt(limit as string) }),
      prisma.campaign.count({ where }),
    ]);

    res.json({ campaigns, total });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch campaigns" });
  }
});

// POST /api/campaigns
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, message, scheduledAt, contactIds, whatsappAccountId, tags } = req.body;

    const campaign = await prisma.campaign.create({
      data: {
        businessId: req.user!.businessId!,
        name,
        description,
        message,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined,
        whatsappAccountId,
        totalContacts: contactIds?.length || 0,
        tags: tags || [],
        status: scheduledAt ? "SCHEDULED" : "DRAFT",
      },
    });

    res.status(201).json({ campaign });
  } catch (err) {
    res.status(500).json({ error: "Failed to create campaign" });
  }
});

// POST /api/campaigns/:id/launch — Start broadcast
router.post("/:id/launch", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await prisma.campaign.findFirst({
      where: { id: req.params.id, businessId: req.user!.businessId },
      include: { whatsappAccount: true },
    });

    if (!campaign) return res.status(404).json({ error: "Campaign not found" });
    if (campaign.status === "ACTIVE") return res.status(409).json({ error: "Campaign already active" });

    await prisma.campaign.update({
      where: { id: campaign.id },
      data: { status: "ACTIVE", startedAt: new Date() },
    });

    // In production: queue broadcast job via Redis/Bull
    // For now: acknowledge launch
    res.json({ success: true, message: "Campaign launched successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to launch campaign" });
  }
});

// GET /api/campaigns/:id/analytics
router.get("/:id/analytics", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const campaign = await prisma.campaign.findFirst({
      where: { id: req.params.id, businessId: req.user!.businessId },
    });

    if (!campaign) return res.status(404).json({ error: "Campaign not found" });

    res.json({
      analytics: {
        totalContacts: campaign.totalContacts,
        sent: campaign.sent,
        delivered: campaign.delivered,
        read: campaign.read,
        replied: campaign.replied,
        failed: campaign.failed,
        deliveryRate: campaign.sent > 0 ? ((campaign.delivered / campaign.sent) * 100).toFixed(1) : 0,
        readRate: campaign.sent > 0 ? ((campaign.read / campaign.sent) * 100).toFixed(1) : 0,
        replyRate: campaign.sent > 0 ? ((campaign.replied / campaign.sent) * 100).toFixed(1) : 0,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

// PATCH /api/campaigns/:id
router.patch("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, message, scheduledAt, status } = req.body;

    const campaign = await prisma.campaign.updateMany({
      where: { id: req.params.id, businessId: req.user!.businessId, status: { in: ["DRAFT", "SCHEDULED"] } },
      data: { name, description, message, scheduledAt: scheduledAt ? new Date(scheduledAt) : undefined, status },
    });

    if (!campaign.count) return res.status(404).json({ error: "Campaign not found or cannot be edited" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update campaign" });
  }
});

// DELETE /api/campaigns/:id
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.campaign.deleteMany({
      where: { id: req.params.id, businessId: req.user!.businessId, status: { in: ["DRAFT", "SCHEDULED"] } },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete campaign" });
  }
});

export default router;
