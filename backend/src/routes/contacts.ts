import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";
import { body, validationResult } from "express-validator";

const router = Router();
const prisma = new PrismaClient();

// GET /api/contacts
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { search, tags, page = "1", limit = "50" } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { businessId: req.user!.businessId };

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: "insensitive" } },
        { phone: { contains: search as string } },
        { email: { contains: search as string, mode: "insensitive" } },
      ];
    }

    if (tags) {
      where.tags = { hasSome: (tags as string).split(",") };
    }

    const [contacts, total] = await Promise.all([
      prisma.contact.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.contact.count({ where }),
    ]);

    res.json({ contacts, total, page: parseInt(page as string), pages: Math.ceil(total / parseInt(limit as string)) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

// POST /api/contacts
router.post(
  "/",
  authenticate,
  [
    body("name").notEmpty().trim(),
    body("phone").notEmpty().trim(),
    body("email").optional().isEmail(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

      const { name, phone, email, tags, notes, source } = req.body;

      const contact = await prisma.contact.create({
        data: {
          businessId: req.user!.businessId!,
          name,
          phone,
          email,
          tags: tags || [],
          notes,
          source,
        },
      });

      res.status(201).json({ contact });
    } catch (err: any) {
      if (err.code === "P2002") {
        return res.status(409).json({ error: "Contact with this phone already exists" });
      }
      res.status(500).json({ error: "Failed to create contact" });
    }
  }
);

// GET /api/contacts/:id
router.get("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const contact = await prisma.contact.findFirst({
      where: { id: req.params.id, businessId: req.user!.businessId },
      include: {
        conversations: {
          include: {
            messages: { orderBy: { createdAt: "desc" }, take: 1 },
          },
          orderBy: { lastMessageAt: "desc" },
          take: 5,
        },
        leads: true,
        appointments: { orderBy: { startTime: "desc" }, take: 5 },
      },
    });

    if (!contact) return res.status(404).json({ error: "Contact not found" });
    res.json({ contact });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contact" });
  }
});

// PUT /api/contacts/:id
router.put("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, tags, notes, source } = req.body;

    const contact = await prisma.contact.updateMany({
      where: { id: req.params.id, businessId: req.user!.businessId },
      data: { name, email, tags, notes, source },
    });

    if (!contact.count) return res.status(404).json({ error: "Contact not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to update contact" });
  }
});

// DELETE /api/contacts/:id
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.contact.deleteMany({
      where: { id: req.params.id, businessId: req.user!.businessId },
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete contact" });
  }
});

// POST /api/contacts/import — CSV import
router.post("/import", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { contacts } = req.body;

    if (!Array.isArray(contacts) || contacts.length === 0) {
      return res.status(400).json({ error: "No contacts provided" });
    }

    const created = await prisma.contact.createMany({
      data: contacts.map((c: any) => ({
        businessId: req.user!.businessId!,
        name: c.name || "Unknown",
        phone: c.phone,
        email: c.email,
        tags: c.tags ? c.tags.split(",").map((t: string) => t.trim()) : [],
        source: "CSV Import",
      })),
      skipDuplicates: true,
    });

    res.json({ created: created.count });
  } catch (err) {
    res.status(500).json({ error: "Failed to import contacts" });
  }
});

export default router;
