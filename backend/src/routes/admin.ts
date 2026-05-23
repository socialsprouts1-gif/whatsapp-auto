import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest, requireRole } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// All admin routes require SUPER_ADMIN role
router.use(authenticate, requireRole("SUPER_ADMIN", "ADMIN"));

// GET /api/admin/stats
router.get("/stats", async (req: AuthRequest, res: Response) => {
  try {
    const [totalUsers, totalBusinesses, activeSubscriptions, totalMessages] = await Promise.all([
      prisma.user.count(),
      prisma.business.count(),
      prisma.subscription.count({ where: { status: "ACTIVE" } }),
      prisma.message.count(),
    ]);

    const mrr = await prisma.subscription.findMany({
      where: { status: "ACTIVE" },
      include: { plan: { select: { price: true } } },
    });

    const totalMRR = mrr.reduce((acc, s) => acc + (s.plan?.price || 0), 0);

    res.json({
      stats: {
        totalUsers,
        totalBusinesses,
        activeSubscriptions,
        totalMessages,
        mrr: totalMRR,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin stats" });
  }
});

// GET /api/admin/users
router.get("/users", async (req: AuthRequest, res: Response) => {
  try {
    const { page = "1", limit = "20", search } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);
    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: "insensitive" } },
        { email: { contains: search as string, mode: "insensitive" } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: {
          business: {
            include: { subscription: { include: { plan: true } } },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ users, total });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// PATCH /api/admin/users/:id
router.patch("/users/:id", async (req: AuthRequest, res: Response) => {
  try {
    const { isActive, role } = req.body;
    await prisma.user.update({
      where: { id: req.params.id },
      data: { ...(isActive !== undefined && { isActive }), ...(role && { role }) },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});

// GET /api/admin/revenue
router.get("/revenue", async (req: AuthRequest, res: Response) => {
  try {
    const payments = await prisma.payment.findMany({
      where: { status: "SUCCEEDED" },
      orderBy: { paidAt: "desc" },
      take: 100,
    });

    const monthly: Record<string, number> = {};
    for (const p of payments) {
      if (!p.paidAt) continue;
      const month = p.paidAt.toISOString().slice(0, 7);
      monthly[month] = (monthly[month] || 0) + p.amount / 100;
    }

    const revenue = Object.entries(monthly)
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-12);

    res.json({ revenue });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch revenue" });
  }
});

export default router;
