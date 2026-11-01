# Revia 🎓

**Revia** is a campus marketplace for college students. Students can list and discover second-hand books, calculators, electronics, furniture and hostel essentials, send purchase requests, chat with the seller, and get notified, all inside one trusted student community.

This repository contains both parts of the project:

| Folder | What it is |
|---|---|
| `frontend/` | React + Vite web app |
| `backend/` | Node.js + Express REST API with MySQL |

## Features

- **Login with Google** through Auth0, with protected routes for logged-in students
- **College email check** (optional, configurable on the server)
- **Student profile** with name, department and semester
- **Sell an item** with photo upload (Cloudinary), price, condition, location and a negotiable option
- **Admin panel** to review, approve or reject listings, and view stats and users
- **Marketplace** with keyword search and category filters (`/marketplace?category=Electronics`)
- **Home page** with featured listings and category cards showing live listing counts
- **Product details** page with seller information
- **Purchase requests**: a buyer sends a request with an optional offer; the seller can accept, decline or complete it, and either side can cancel an accepted deal
- **Automatic item status**: available, reserved and sold
- **Private chat** that opens only after the seller accepts a request
- **Notifications** for new requests, decisions, cancellations, completions and messages, with an unread badge on the bell icon (refreshed every 15 seconds)
- Responsive, clean and student-focused UI

## Tech Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite, React Router, Axios, React Icons |
| Authentication | Auth0 |
| Backend | Node.js, Express |
| Database | MySQL (`mysql2`) |
| Image storage | Cloudinary (via Multer) |

## Project Structure

```
.
├── frontend/
│   └── src/
│       ├── api/          # Axios client with Auth0 access token
│       ├── components/   # Navbar, sidebar, topbar, product card, route guards
│       ├── context/      # Auth context and provider
│       ├── data/         # Static data (categories, FAQ, steps)
│       ├── hooks/        # Custom hooks (e.g. unread notification count)
│       └── pages/        # Home, Marketplace, ProductDetails, Deals, Profile, Admin, Notifications
└── backend/
    ├── config/           # Cloudinary config
    ├── middleware/       # Auth, admin and upload middleware
    ├── src/
    │   ├── controllers/  # Business logic
    │   ├── routes/       # API routes
    │   ├── db/           # MySQL connection pool
    │   └── app.js        # Express app
    └── server.js         # Entry point
```

## Getting Started

### Prerequisites

- Node.js (LTS) and npm
- MySQL
- An Auth0 application and API
- A Cloudinary account

### 1. Clone the repository

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Set up the database

Create a MySQL database and the following tables: `users`, `products`, `deals`, `messages` and `notifications`.

### 3. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=

AUTH0_DOMAIN=
AUTH0_AUDIENCE=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

COLLEGE_EMAIL_DOMAIN=
ADMIN_EMAILS=
JWT_SECRET=
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

### 4. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_URL=http://localhost:3000
VITE_AUTH0_DOMAIN=
VITE_AUTH0_CLIENT_ID=
VITE_AUTH0_AUDIENCE=
```

Start the dev server:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

> `.env` files are git-ignored. Never commit them.

### Available Scripts

| Folder | Command | Description |
|---|---|---|
| `frontend` | `npm run dev` | Start the development server |
| `frontend` | `npm run build` | Create a production build in `dist/` |
| `frontend` | `npm run lint` | Check the code with ESLint |
| `backend` | `npm start` | Start the API with nodemon |

## API Overview

| Area | Endpoints |
|---|---|
| Auth | `GET /auth/me`, `PUT /auth/profile` |
| Products | `GET /products`, `GET /products/category-counts`, `GET /products/mine`, `GET /products/:id`, `POST /products`, `POST /products/upload-image` |
| Deals | `POST /deals`, `GET /deals`, `GET /deals/:id`, `PATCH /deals/:id/accept`, `/decline`, `/cancel`, `/complete`, `GET` and `POST /deals/:id/messages` |
| Notifications | `GET /notifications`, `GET /notifications/unread-count`, `PATCH /notifications/read-all`, `PATCH /notifications/:id/read` |
| Admin | `GET /admin/stats`, `GET /admin/listings`, `PATCH /admin/listings/:id/approve`, `PATCH /admin/listings/:id/reject`, `GET /admin/users` |

Most endpoints require an Auth0 access token in the `Authorization: Bearer <token>` header.

## How It Works

1. A seller lists an item, and an admin approves it.
2. The item appears in the marketplace and on the home page.
3. A buyer sends a request, and the seller is notified.
4. The seller accepts: the item is reserved, other pending requests are declined, and a chat opens.
5. After the handover, the seller marks the deal complete and the item becomes sold.

## Screenshots

<!-- Add screenshots here, for example: -->
<!-- ![Home](docs/home.png) -->

## Future Improvements

- Real-time notifications and chat using WebSockets
- Seller ratings and reviews
- Wishlist and saved searches

## Author

Built by **Vanshika Bhalla** 
