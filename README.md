# Plates

**Plates** is a split-bill dining and shared-expense Progressive Web App (PWA) designed to make splitting tabs with friends effortless, transparent, and social. Whether you're dining out, grabbing groceries, or sharing entertainment costs, Plates tracks who owes whom and keeps every settlement verified.

---

## 📸 Screenshots

### Mobile Experience

| Home Dashboard | Bills List | New Bill | Split Review | Friend Request |
| :---: | :---: | :---: | :---: | :---: |
| <img src="screenshots/home-mobile.png" alt="Home Dashboard (Mobile)" width="180" /> | <img src="screenshots/bills-list.png" alt="Bills List (Mobile)" width="180" /> | <img src="screenshots/new-bill-amount.png" alt="New Bill (Mobile)" width="180" /> | <img src="screenshots/new-bill-review.png" alt="Split Review (Mobile)" width="180" /> | <img src="screenshots/friend-request.png" alt="Incoming Friend Request (Mobile)" width="180" /> |

### Desktop Experience

| Home Dashboard | Incoming Bill Request |
| :---: | :---: |
| <img src="screenshots/home-desktop.png" alt="Home Dashboard (Desktop)" width="420" /> | <img src="screenshots/incoming-bill-desktop.png" alt="Incoming Bill Request (Desktop)" width="420" /> |

---

## ✨ What Plates Does

### 🍽️ Bill Splitting
- **Create & Categorize Bills:** Log shared expenses with a title, total amount, and category tag (e.g., *Restaurant*, *Grocery*, *Entertainment*).
- **Equal or Custom Splits:** Automatically split the total evenly across participants or customize each person's exact share.
- **Accept or Decline Invitations:** Invited friends receive incoming bill requests they can review and accept or decline before the balance is tracked.

### 💸 Balance Tracking & Two-Step Settlement
- **Live Net Balances:** View at a glance what friends owe you and what you owe them, aggregated across all unsettled bills on the Home and Friends screens.
- **Verified Payments:** Instead of one-sided "mark as paid" toggles, Plates uses a two-step confirmation flow:
  1. A participant marks their share as sent.
  2. The bill creator confirms (or declines) receipt of the payment before the share is marked settled.

### 👥 Friends & Social Discovery
- **Username & Profile Search:** Find friends by name or `@username`.
- **QR Code Sharing & Scanning:** Add friends in person by scanning or sharing personal QR codes.
- **Device Contacts Matching:** Match phone contacts against existing Plates users or send invites to friends who haven't joined yet.
- **Friend Profiles:** Inspect per-friend transaction history and net balance in a dedicated detail view.

### 📱 Mobile-First PWA Experience
- **Installable App:** Built with service worker support and a web app manifest for standalone mobile and desktop installation.
- **Live In-App Alerts:** Real-time popups for incoming friend requests, new bills, and payment confirmations.
- **Native-Style Navigation:** Edge-swipe back gestures, responsive bottom/desktop navigation, and automatic or manual light/dark theme switching.
- **Google Sign-In & Profile Controls:** Authenticated via Google OAuth with customizable display names, avatars, `@username` handles, and full account deletion.

---

## 🏗️ Architecture & Project Structure

Plates is organized as a TypeScript monorepo with a React frontend and an Express REST API backed by Supabase:

```text
Plates/
├── frontend/          # React + TypeScript + Vite + Tailwind CSS PWA
│   └── src/
│       ├── views/         # Home, BillsList, BillDetail, FriendsList, FriendDetail, SearchFriends, Settings, Login
│       ├── components/    # Modals (NewBill, IncomingBill, QR, Profile), navigation, live alerts
│       ├── services/      # Authenticated API client, device/Google contacts helpers
│       ├── lib/           # DataContext, Supabase client, React Query setup, profile sync
│       └── utils/         # QR code generation/scanning, edge-swipe gesture hook
└── backend/           # Node.js + Express 5 REST API
    └── src/
        ├── server.ts      # Bills, payments, friends, profile search, and account routes
        ├── middleware/    # Supabase JWT authentication
        └── utils/         # Supabase service client
```

### How It Works
1. **Authentication:** Users sign in with Google via Supabase Auth. The frontend attaches the Supabase JWT access token to every `/api` request, and the backend verifies it via `authenticate` middleware.
2. **Data & State:** Core entities—`profiles`, `friends`, `bills`, and `participants`—live in Supabase PostgreSQL. The frontend caches and syncs state through React Context (`DataContext`) and TanStack React Query.
3. **API & Protections:** The Express backend enforces Helmet security headers, strict CORS policies, duplicate-submission protection, and per-user rate limiting across bill creation, mutations, and search endpoints.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, TanStack React Query, Lucide Icons |
| **Backend** | Node.js, Express 5, TypeScript, Helmet, Express Rate Limit |
| **Database & Auth** | Supabase (PostgreSQL + Google OAuth) |
| **PWA** | Web App Manifest, Service Worker |
