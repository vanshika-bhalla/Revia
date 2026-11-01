# Revia 🎓

**Revia** is a campus marketplace for college students. Students can list and discover second-hand books, calculators, electronics, furniture and hostel essentials, send purchase requests, chat with the seller, and get notified, all inside one trusted student community.

This repository contains the **frontend** (React + Vite). It talks to a separate Node.js / Express / MySQL backend.

## Features

- **Login with Google** through Auth0, with protected routes for logged-in students
- **Student profile** (name, department, semester, profile image)
- **Sell an item** with photo upload, price, condition, location and a negotiable option
- **Admin review**: new listings stay hidden until an admin approves them
- **Marketplace** with keyword search and category filters 
- **Home page** with featured listings and category cards showing live listing counts
- **Product details** page with seller information
- **Purchase requests**: send a request with an optional offer; the seller can accept, decline or complete it, and either side can cancel an accepted deal
- **Automatic item status**: available, reserved and sold
- **Private chat** that opens only after the seller accepts a request
- **Notifications** for new requests, decisions, cancellations, completions and messages, with an unread badge on the bell icon (refreshed every 15 seconds)
- Responsive, clean and student-focused UI

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| HTTP | Axios |
| Authentication | Auth0 (React SDK) |
| Icons | React Icons |
| Styling | CSS |
| Backend (separate repo) | Node.js, Express, MySQL, Cloudinary |

## Project Structure

```
src/
├── api/            # Axios client with Auth0 access token
├── components/     # Navbar, sidebar, topbar, product card, route guards
├── context/        # Auth context and provider
├── data/           # Static data (categories, FAQ, steps)
├── hooks/          # Custom hooks (e.g. unread notification count)
├── pages/          # Home, Marketplace, ProductDetails, Deals, Profile, Admin, Notifications
├── App.jsx         # Routes
└── main.jsx        # App entry point
```

## Getting Started

### Prerequisites
- Node.js and npm
- The Revia backend running locally (see the backend repository)
- An Auth0 application and API (domain, client ID and audience)

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd CampusConnect
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the project root

```env
VITE_API_URL=http://localhost:3000
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_AUDIENCE=your-api-identifier
```

> `.env` is git-ignored. Never commit it.

4. Start the development server

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

## How It Works

1. A seller lists an item, and an admin approves it.
2. The item appears in the marketplace and on the home page.
3. A buyer sends a request, and the seller is notified.
4. The seller accepts, so the item is reserved, other pending requests are declined, and a chat opens.
5. After the handover, the seller marks the deal complete and the item becomes sold.

## Future Improvements

- Real-time notifications and chat using WebSockets
- Seller ratings and reviews
- Wishlist and saved searches

## Author

Built by **Vanshika Bhalla**