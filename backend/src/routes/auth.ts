import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";
import { body, validationResult } from "express-validator";
import { v4 as uuidv4 } from "uuid";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || "neuraxine-secret-key";
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

// POST /api/auth/register
router.post(
  "/register",
  [
    body("name").notEmpty().trim().withMessage("Name is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
    body("businessName").notEmpty().trim().withMessage("Business name is required"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password, businessName } = req.body;

      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 12);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: "CLIENT",
          isVerified: false,
          business: {
            create: {
              name: businessName,
              subscription: {
                create: {
                  status: "TRIAL",
                  trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                  plan: {
                    connectOrCreate: {
                      where: { slug: "starter" },
                      create: {
                        name: "Starter",
                        slug: "starter",
                        price: 4999,
                        maxNumbers: 1,
                        maxConversations: 1000,
                        maxAgents: 1,
                        features: ["1 WhatsApp Number", "1000 conversations/month", "Basic AI"],
                      },
                    },
                  },
                },
              },
              aiSettings: {
                create: {
                  model: "gpt-4",
                  temperature: 0.7,
                  enabled: true,
                },
              },
            },
          },
        },
        include: { business: true },
      });

      const token = uuidv4();
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          expiresAt: new Date(Date.now() + SESSION_DURATION),
        },
      });

      const jwtToken = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.status(201).json({
        message: "Account created successfully",
        token: jwtToken,
        sessionToken: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          businessId: user.business?.id,
        },
      });
    } catch (err) {
      console.error("Register error:", err);
      res.status(500).json({ error: "Registration failed" });
    }
  }
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").notEmpty(),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      const user = await prisma.user.findUnique({
        where: { email },
        include: { business: { select: { id: true } } },
      });

      if (!user || !user.password) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      if (!user.isActive) {
        return res.status(403).json({ error: "Account suspended. Contact support." });
      }

      await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      });

      const token = uuidv4();
      await prisma.session.create({
        data: {
          userId: user.id,
          token,
          expiresAt: new Date(Date.now() + SESSION_DURATION),
        },
      });

      const jwtToken = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        message: "Login successful",
        token: jwtToken,
        sessionToken: token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          businessId: user.business?.id,
        },
      });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ error: "Login failed" });
    }
  }
);

// POST /api/auth/logout
router.post("/logout", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (token) {
      await prisma.session.deleteMany({ where: { token } });
    }
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ error: "Logout failed" });
  }
});

// GET /api/auth/me
router.get("/me", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      include: {
        business: {
          include: {
            subscription: { include: { plan: true } },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        isVerified: user.isVerified,
        business: user.business
          ? {
              id: user.business.id,
              name: user.business.name,
              subscription: user.business.subscription,
            }
          : null,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

// POST /api/auth/forgot-password
router.post(
  "/forgot-password",
  [body("email").isEmail().normalizeEmail()],
  async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });

      // Always return success to prevent email enumeration
      res.json({ message: "If an account exists, a reset email has been sent." });

      if (user) {
        // In production: send password reset email
        console.log(`Password reset requested for: ${email}`);
      }
    } catch (err) {
      res.status(500).json({ error: "Failed to process request" });
    }
  }
);

export default router;
