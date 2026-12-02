# Plates

Plates is a web app for splitting dining and group bills with friends. It tracks who owes whom across shared expenses and uses a two-step payment check so both sides agree when a bill is settled.

## Screenshots

### Mobile

| Home | Bills | New Bill | Split Review | Friend Request |
| :---: | :---: | :---: | :---: | :---: |
| <img src="screenshots/home-mobile.png" alt="Home Dashboard (Mobile)" width="180" /> | <img src="screenshots/bills-list.png" alt="Bills List (Mobile)" width="180" /> | <img src="screenshots/new-bill-amount.png" alt="New Bill (Mobile)" width="180" /> | <img src="screenshots/new-bill-review.png" alt="Split Review (Mobile)" width="180" /> | <img src="screenshots/friend-request.png" alt="Incoming Friend Request (Mobile)" width="180" /> |

### Desktop

| Home | Incoming Bill Request |
| :---: | :---: |
| <img src="screenshots/home-desktop.png" alt="Home Dashboard (Desktop)" width="420" /> | <img src="screenshots/incoming-bill-desktop.png" alt="Incoming Bill Request (Desktop)" width="420" /> |

## Features

- **Bill splitting:** Create a bill with a total, title, and category (`Restaurant`, `Grocery`, `Entertainment`). Split evenly or adjust individual shares before sending.
- **Accept or decline bills:** Friends see incoming bills in their queue and can accept or decline before the amount counts toward their balance.
- **Two-step settlement:** A participant marks their share as paid, and the person who created the bill confirms (or declines) that they received it.
- **Balances:** The Home and Friends views calculate what you are owed and what you owe across all unsettled bills.
- **Finding friends:** Search by name or `@username`, scan or share a QR code, or match people from your phone contacts.
- **PWA and mobile support:** Can be installed on phone or desktop, supports light and dark mode, and includes edge-swipe back navigation on mobile.
- **Google sign-in:** Sign in with Google, pick a `@username`, update your display name or photo, or delete your account from Settings.

## Project Structure

```text
Plates/
├── frontend/          # React + TypeScript + Vite + Tailwind CSS
│   └── src/
│       ├── views/         # Home, BillsList, BillDetail, FriendsList, FriendDetail, SearchFriends, Settings, Login
│       ├── components/    # Modals, navigation bars, notification popups
│       ├── services/      # API client and contacts helpers
│       ├── lib/           # DataContext, Supabase client, React Query config
│       └── utils/         # QR code tools and swipe-back hook
└── backend/           # Express API server
    └── src/
        ├── server.ts      # Routes for bills, payments, friends, profiles, and account deletion
        ├── middleware/    # Supabase JWT auth check
        └── utils/         # Supabase client
```

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router, TanStack React Query, Lucide Icons
- **Backend:** Node.js, Express 5, TypeScript, Helmet, Express Rate Limit
- **Database & Auth:** Supabase (PostgreSQL + Google OAuth)
