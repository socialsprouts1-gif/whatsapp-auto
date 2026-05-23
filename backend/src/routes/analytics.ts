import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/analytics/overview
router.get("/overview", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const businessId = req.user!.businessId!;
    const { period = "7d" } = req.query;

    const daysMap: Record<string, number> = { "7d": 7, "30d": 30, "90d": 90 };
    const days = daysMap[period as string] || 7;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const [
      totalMessages,
      totalContacts,
      totalLeads,
      conversions,
      aiMessages,
      campaigns,
    ] = await Promise.all([
      prisma.message.count({ where: { conversation: { businessId }, createdAt: { gte: startDate } } }),
      prisma.contact.count({ where: { businessId, createdAt: { gte: startDate } } }),
      prisma.lead.count({ where: { businessId, createdAt: { gte: startDate } } }),
      prisma.lead.count({ where: { businessId, stage: "WON", updatedAt: { gte: startDate } } }),
      prisma.message.count({ where: { conversation: { businessId }, isAI: true, createdAt: { gte: startDate } } }),
      prisma.campaign.count({ where: { businessId, createdAt: { gte: startDate } } }),
    ]);

    const conversionRate = totalLeads > 0 ? ((conversions / totalLeads) * 100).toFixed(1) : 0;
    const aiRate = totalMessages > 0 ? ((aiMessages / totalMessages) * 100).toFixed(1) : 0;

    res.json({
      overview: {
        totalMessages,
        totalContacts,
        totalLeads,
        conversions,
        conversionRate: parseFloat(conversionRate as string),
        aiResponseRate: parseFloat(aiRate as string),
        campaignsRun: campaigns,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

// GET /api/analytics/messages — Daily message volume
router.get("/messages", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const businessId = req.user!.businessId!;
    const { days = "7" } = req.query;
    const numDays = parseInt(days as string);

    const data = await prisma.analytics.findMany({
      where: {
        businessId,
        date: { gte: new Date(Date.now() - numDays * 24 * 60 * 60 * 1000) },
      },
      orderBy: { date: "asc" },
    });

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch message analytics" });
  }
});

// GET /api/analytics/leads — Lead funnel data
router.get("/leads", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const businessId = req.user!.businessId!;

    const stageGroups = await prisma.lead.groupBy({
      by: ["stage"],
      where: { businessId },
      _count: { stage: true },
    });

    const funnel = [
      "NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "NEGOTIATION", "WON"
    ].map(stage => ({
      stage,
      count: stageGroups.find(g => g.stage === stage)?._count.stage || 0,
    }));

    res.json({ funnel });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch lead analytics" });
  }
});

// GET /api/analytics/revenue
router.get("/revenue", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const businessId = req.user!.businessId!;

    const wonLeads = await prisma.lead.findMany({
      where: { businessId, stage: "WON" },
      select: { value: true, updatedAt: true },
    });

    const monthly: Record<string, number> = {};
    for (const lead of wonLeads) {
      const month = lead.updatedAt.toISOString().slice(0, 7);
      monthly[month] = (monthly[month] || 0) + (lead.value || 0);
    }

    const revenue = Object.entries(monthly)
      .map(([month, value]) => ({ month, value }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6);

    res.json({ revenue });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch revenue analytics" });
  }
});

export default router;
