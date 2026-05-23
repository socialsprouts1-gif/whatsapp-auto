import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { stage, priority, page = "1", limit = "50" } = req.query;
    const where: any = { businessId: req.user!.businessId };
    if (stage) where.stage = stage;
    if (priority) where.priority = priority;

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        include: {
          contact: { select: { name: true, phone: true, email: true } },
          assignedTo: { include: { user: { select: { name: true } } } },
        },
        orderBy: { updatedAt: "desc" },
        skip: (parseInt(page as string) - 1) * parseInt(limit as string),
        take: parseInt(limit as string),
      }),
      prisma.lead.count({ where }),
    ]);

    res.json({ leads, total });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { contactId, title, stage, value, priority, tags, notes } = req.body;
    const lead = await prisma.lead.create({
      data: {
        businessId: req.user!.businessId!,
        contactId,
        title,
        stage: stage || "NEW",
        value,
        priority: priority || "MEDIUM",
        tags: tags || [],
        notes,
      },
    });
    res.status(201).json({ lead });
  } catch (err) {
    res.status(500).json({ error: "Failed to create lead" });
  }
});

router.patch("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { stage, priority, value, notes, assignedToId } = req.body;
    await prisma.lead.updateMany({
      where: { id: req.params.id, businessId: req.user!.businessId },
      data: {
        ...(stage && { stage }),
        ...(priority && { priority }),
        ...(value !== undefined && { value }),
        ...(notes && { notes }),
        ...(assignedToId !== undefined && { assignedToId }),
        ...(stage === "WON" && { closedAt: new Date() }),
      },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update lead" });
  }
});

router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.lead.deleteMany({ where: { id: req.params.id, businessId: req.user!.businessId } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete lead" });
  }
});

export default router;
