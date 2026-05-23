import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status, from, to } = req.query;
    const where: any = { contact: { businessId: req.user!.businessId } };
    if (status) where.status = status;
    if (from || to) {
      where.startTime = {};
      if (from) where.startTime.gte = new Date(from as string);
      if (to) where.startTime.lte = new Date(to as string);
    }

    const appointments = await prisma.appointment.findMany({
      where,
      include: { contact: { select: { name: true, phone: true } } },
      orderBy: { startTime: "asc" },
    });

    res.json({ appointments });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { contactId, title, type, startTime, endTime, duration, platform, meetingLink, notes } = req.body;

    const appointment = await prisma.appointment.create({
      data: {
        businessId: req.user!.businessId!,
        contactId,
        title,
        type: type || "Call",
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        duration: duration || 30,
        platform,
        meetingLink,
        notes,
        status: "CONFIRMED",
      },
    });

    res.status(201).json({ appointment });
  } catch (err) {
    res.status(500).json({ error: "Failed to create appointment" });
  }
});

router.patch("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { status, startTime, endTime, notes } = req.body;
    await prisma.appointment.updateMany({
      where: { id: req.params.id },
      data: {
        ...(status && { status }),
        ...(startTime && { startTime: new Date(startTime) }),
        ...(endTime && { endTime: new Date(endTime) }),
        ...(notes && { notes }),
      },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update appointment" });
  }
});

export default router;
