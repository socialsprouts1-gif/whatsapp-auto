import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const flows = await prisma.automationFlow.findMany({
      where: { businessId: req.user!.businessId },
      orderBy: { createdAt: "desc" },
    });
    res.json({ flows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch automation flows" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, trigger, steps } = req.body;
    const flow = await prisma.automationFlow.create({
      data: {
        businessId: req.user!.businessId!,
        name,
        description,
        trigger,
        steps: steps || [],
        status: "DRAFT",
      },
    });
    res.status(201).json({ flow });
  } catch (err) {
    res.status(500).json({ error: "Failed to create automation" });
  }
});

router.patch("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, trigger, steps, status } = req.body;
    await prisma.automationFlow.updateMany({
      where: { id: req.params.id, businessId: req.user!.businessId },
      data: { name, description, trigger, steps, status },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update automation" });
  }
});

router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.automationFlow.deleteMany({
      where: { id: req.params.id, businessId: req.user!.businessId },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete automation" });
  }
});

export default router;
