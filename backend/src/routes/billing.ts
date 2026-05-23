import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import Stripe from "stripe";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", { apiVersion: "2024-11-20.acacia" });

// GET /api/billing/plans
router.get("/plans", async (req: Request, res: Response) => {
  try {
    const plans = await prisma.plan.findMany({
      where: { isActive: true },
      orderBy: { price: "asc" },
    });
    res.json({ plans });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch plans" });
  }
});

// GET /api/billing/subscription
router.get("/subscription", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const subscription = await prisma.subscription.findUnique({
      where: { businessId: req.user!.businessId },
      include: {
        plan: true,
        payments: { orderBy: { createdAt: "desc" }, take: 10 },
      },
    });
    res.json({ subscription });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch subscription" });
  }
});

// POST /api/billing/create-checkout
router.post("/create-checkout", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { planId } = req.body;

    const plan = await prisma.plan.findUnique({ where: { id: planId } });
    if (!plan) return res.status(404).json({ error: "Plan not found" });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: { name: `Neuraxine AI - ${plan.name} Plan` },
            unit_amount: plan.price * 100,
            recurring: { interval: "month" },
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/billing?success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/billing?cancelled=true`,
      metadata: {
        businessId: req.user!.businessId!,
        planId,
      },
    });

    res.json({ checkoutUrl: session.url });
  } catch (err) {
    res.status(500).json({ error: "Failed to create checkout session" });
  }
});

// POST /api/billing/webhook — Stripe webhook
router.post("/webhook", async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"] as string;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err: any) {
    return res.status(400).json({ error: `Webhook error: ${err.message}` });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.CheckoutSession;
        const { businessId, planId } = session.metadata || {};
        if (businessId && planId) {
          await prisma.subscription.upsert({
            where: { businessId },
            create: {
              businessId,
              planId,
              status: "ACTIVE",
              stripeCustomerId: session.customer as string,
              stripeSubId: session.subscription as string,
            },
            update: {
              planId,
              status: "ACTIVE",
              stripeSubId: session.subscription as string,
            },
          });
        }
        break;
      }
      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        const sub = await prisma.subscription.findFirst({
          where: { stripeSubId: invoice.subscription as string },
        });
        if (sub) {
          await prisma.payment.create({
            data: {
              subscriptionId: sub.id,
              stripePaymentId: invoice.id,
              amount: invoice.amount_paid,
              currency: invoice.currency,
              status: "SUCCEEDED",
              paidAt: new Date(),
            },
          });
          await prisma.subscription.update({
            where: { id: sub.id },
            data: { status: "ACTIVE" },
          });
        }
        break;
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await prisma.subscription.updateMany({
          where: { stripeSubId: subscription.id },
          data: { status: "CANCELLED" },
        });
        break;
      }
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook processing error:", err);
    res.status(500).json({ error: "Webhook processing failed" });
  }
});

// POST /api/billing/cancel
router.post("/cancel", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const sub = await prisma.subscription.findUnique({
      where: { businessId: req.user!.businessId },
    });

    if (!sub?.stripeSubId) {
      return res.status(400).json({ error: "No active subscription found" });
    }

    await stripe.subscriptions.update(sub.stripeSubId, { cancel_at_period_end: true });

    await prisma.subscription.update({
      where: { id: sub.id },
      data: { cancelAtPeriodEnd: true },
    });

    res.json({ success: true, message: "Subscription will be cancelled at period end" });
  } catch (err) {
    res.status(500).json({ error: "Failed to cancel subscription" });
  }
});

export default router;
