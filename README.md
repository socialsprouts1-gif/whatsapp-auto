# Neuraxine AI — WhatsApp Automation SaaS Platform

> AI-powered WhatsApp automation that converts leads, books appointments, and scales your business 24/7.

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, TypeScript, TailwindCSS, Framer Motion, Recharts |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Cache | Redis |
| Realtime | Socket.io |
| AI | OpenAI GPT-4 |
| WhatsApp | Meta WhatsApp Cloud API |
| Payments | Stripe |
| Auth | JWT + Google OAuth |
| Deploy | Docker, Vercel (frontend), Railway/Render (backend) |

## 📁 Project Structure

```
neuraxine-ai/
├── frontend/                 # Next.js 15 app
│   ├── app/
│   │   ├── (auth)/          # Login, Signup, Forgot Password
│   │   ├── (dashboard)/     # Client dashboard pages
│   │   │   ├── dashboard/   # Main overview
│   │   │   ├── conversations/
│   │   │   ├── campaigns/
│   │   │   ├── contacts/
│   │   │   ├── crm/
│   │   │   ├── automation/
│   │   │   ├── appointments/
│   │   │   ├── analytics/
│   │   │   ├── ai-settings/
│   │   │   ├── billing/
│   │   │   └── settings/
│   │   ├── admin/           # Super admin panel
│   │   └── page.tsx         # Landing page
│   ├── components/
│   │   ├── landing/         # Landing page sections
│   │   ├── dashboard/       # Dashboard components
│   │   └── ui/              # Shared UI components
│   └── lib/                 # API client, utilities
│
├── backend/                  # Node.js API
│   └── src/
│       ├── routes/          # API endpoints
│       │   ├── auth.ts      # Authentication
│       │   ├── whatsapp.ts  # WhatsApp webhook + send
│       │   ├── messages.ts  # Conversations & messages
│       │   ├── contacts.ts  # Contact management
│       │   ├── campaigns.ts # Broadcast campaigns
│       │   ├── leads.ts     # CRM leads
│       │   ├── analytics.ts # Analytics data
│       │   ├── appointments.ts
│       │   ├── automation.ts
│       │   ├── billing.ts   # Stripe integration
│       │   └── admin.ts     # Admin panel
│       ├── services/
│       │   └── aiService.ts # OpenAI integration
│       ├── middleware/
│       │   └── auth.ts      # JWT authentication
│       └── prisma/
│           └── schema.prisma # Full database schema
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## ⚡ Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 16
- Redis 7

### 1. Clone & Configure

```bash
git clone https://github.com/your-org/neuraxine-ai
cd neuraxine-ai
cp .env.example .env
# Edit .env with your API keys
```

### 2. Start with Docker (Recommended)

```bash
docker-compose up -d
```

### 3. Or run manually

```bash
# Backend
cd backend
npm install
npx prisma migrate dev
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### 4. Access the app

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:4000 |
| API Health | http://localhost:4000/health |
| Prisma Studio | http://localhost:5555 |

## 🔑 API Keys Required

### Meta WhatsApp Cloud API
1. Go to [developers.facebook.com](https://developers.facebook.com)
2. Create a WhatsApp Business app
3. Get: `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`
4. Set webhook URL: `https://your-domain.com/api/whatsapp/webhook`

### OpenAI API
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create API key
3. Set: `OPENAI_API_KEY`

### Stripe
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Get API keys
3. Set up webhook endpoint
4. Set: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`

## 🗄️ Database Schema

Full PostgreSQL schema via Prisma includes:

- **Users & Auth** — JWT sessions, Google OAuth, role-based access
- **Business** — Multi-tenant business accounts
- **Subscription & Payments** — Stripe-integrated billing
- **WhatsApp Accounts** — Multi-number support
- **Contacts** — Full contact management with tags
- **Leads** — CRM pipeline with 6 stages
- **Conversations & Messages** — Full chat history
- **Campaigns** — Broadcast & drip campaigns
- **Appointments** — Calendar & booking system
- **Automation Flows** — Visual workflow builder data
- **AI Settings** — Per-client AI configuration
- **Analytics** — Daily metrics tracking

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy --prod
```

### Backend (Railway)
```bash
# Connect Railway to your GitHub repo
# Set environment variables in Railway dashboard
# Railway auto-deploys on push
```

### Backend (Render)
```bash
# Create new Web Service on render.com
# Connect GitHub repo
# Build: npm install && npm run build
# Start: npm start
```

## 🔒 Security Features

- JWT authentication with session management
- Rate limiting (global + per-route)
- Helmet.js security headers
- CORS configuration
- Input validation with express-validator + zod
- bcrypt password hashing (12 rounds)
- WhatsApp webhook signature verification
- Stripe webhook signature verification
- Role-based access control (SUPER_ADMIN, ADMIN, CLIENT, AGENT)

## 📊 Key Features

| Feature | Status |
|---------|--------|
| Landing Page | ✅ Complete |
| Auth (Login/Signup/Google) | ✅ Complete |
| Dashboard Overview | ✅ Complete |
| Conversations (Live Chat) | ✅ Complete |
| CRM + Pipeline | ✅ Complete |
| Bulk Campaigns | ✅ Complete |
| Automation Builder | ✅ Complete |
| Appointment Booking | ✅ Complete |
| Analytics Dashboard | ✅ Complete |
| AI Settings & Training | ✅ Complete |
| Billing & Subscriptions | ✅ Complete |
| Admin Panel | ✅ Complete |
| WhatsApp Cloud API | ✅ Complete |
| OpenAI Integration | ✅ Complete |
| Stripe Integration | ✅ Complete |
| Socket.io Realtime | ✅ Complete |
| Docker Support | ✅ Complete |

## 📞 Support

- Email: hello@neuraxine.ai
- WhatsApp: +91 98765 43210
- Docs: docs.neuraxine.ai
