# Yash Soni – Personal Portfolio

Official Full Stack Development internship project (**Thiranex EduTech LLP**) built with **React.js (Vite)**, **Custom CSS**, **Framer Motion**, **Lucide React**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

---

## Architecture & Project Structure

```text
thiranex/
├── README.md
├── .gitignore
├── client/                         # Frontend (React + Vite + Custom CSS)
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── Yash_Soni_Resume.pdf    # Downloadable PDF resume
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Hero.jsx
│       │   ├── About.jsx
│       │   ├── Skills.jsx
│       │   ├── Projects.jsx
│       │   ├── ProjectCard.jsx
│       │   ├── Experience.jsx
│       │   ├── Education.jsx
│       │   ├── Contact.jsx
│       │   └── Footer.jsx
│       ├── data/
│       │   └── portfolioData.js    # Editable profile, skills, experience, education & social links
│       ├── services/
│       │   └── api.js              # REST API client for /api/health, /api/projects, /api/contact
│       └── styles/
│           ├── variables.css       # Dark navy & electric blue design tokens
│           ├── global.css          # Base styles, buttons, glass cards, utilities
│           └── sections.css        # Section layouts & responsive breakpoints
└── server/                         # Backend (Node.js + Express + Mongoose)
    ├── .env.example
    ├── package.json
    ├── server.js                   # Entry point, DB connection, auto-seed & graceful shutdown
    └── src/
        ├── app.js                  # Express middleware, Helmet, CORS, routes & error handling
        ├── config/
        │   └── db.js               # Mongoose connection helper
        ├── controllers/
        │   ├── projectController.js
        │   └── contactController.js
        ├── middleware/
        │   ├── errorHandler.js
        │   └── validateRequest.js
        ├── models/
        │   ├── Project.js
        │   └── ContactMessage.js
        ├── routes/
        │   ├── projectRoutes.js
        │   └── contactRoutes.js
        └── seed/
            └── seedProjects.js     # Initial 3 projects seed script
```

---

## Implemented Features

- **Modern Dark UI**: Black/navy background with electric blue accents, glassmorphic cards, smooth scrolling, and Framer Motion animations built entirely with Custom CSS.
- **Responsive Design**: Tailored breakpoints for desktop, tablet, and mobile devices including a mobile navigation drawer.
- **Database-Driven Verified Projects**: Seven audited projects (`M3 GameBridge`, `Macora`, `PiBOX Live`, `SmartTrip`, `Smart Healthcare`, `LifeLink`, and `Full Stack Portfolio Website`) stored in MongoDB and retrieved dynamically via `GET /api/projects` and `GET /api/projects/:id`, with category filters (`All`, `Web Development`, `AI & ML`, `macOS Applications`, `Healthcare`), live search, custom abstract CSS illustrations, and dedicated project detail views.
- **Protected Admin Endpoints**: `POST`, `PUT`, and `DELETE` on `/api/projects` require `ADMIN_API_KEY` (`x-admin-api-key` or `Authorization: Bearer`) while keeping public read endpoints accessible.
- **Functional Contact Form**: Client-side and server-side validated form (`name`, `email`, `subject`, `message`) that stores submissions in MongoDB via `POST /api/contact`.
- **Downloadable Resume**: Included PDF file served from `client/public/Yash_Soni_Resume.pdf`.
- **Editable Placeholders**: Personal social links, academic graduation dates/CGPA (`client/src/data/portfolioData.js`), and project URLs (`server/src/seed/seedProjects.js`) are cleanly separated and easy to update.

---

## Prerequisites

- **Node.js** v18+ (tested with v25.9.0)
- **npm** v9+
- **MongoDB** (local Community Server `mongod` or a free **MongoDB Atlas** cluster)

---

## Local Installation & Setup

### 1. Configure Backend Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env` if needed:

```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/yash_soni_portfolio
CLIENT_URL=http://localhost:5173
AUTO_SEED=true
ADMIN_API_KEY=replace-with-a-strong-random-admin-key
```

### 2. Install Backend Dependencies & Seed Database

```bash
cd server
npm install
npm run seed
```

> Note: `AUTO_SEED=true` also automatically inserts the 3 initial projects on server startup if the `projects` collection is empty.

### 3. Configure & Install Frontend

```bash
cd ../client
cp .env.example .env
npm install
```

In local development, `client/vite.config.js` proxies `/api/*` requests directly to `http://localhost:5001` (avoiding macOS AirPlay Receiver conflicts on port `5000`). You can keep `VITE_API_URL=` empty locally or set `VITE_API_URL=http://localhost:5001`.

### 4. Run Both Servers

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## REST API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns API and MongoDB connection status |
| `GET` | `/api/projects` | Fetch all projects (supports `?category=...`, `?search=...`, `?featured=true`) |
| `GET` | `/api/projects/:id` | Fetch a single project by MongoDB ObjectId or `projectId` slug |
| `POST` | `/api/projects` | Create a new validated project record (requires `ADMIN_API_KEY`) |
| `PUT` | `/api/projects/:id` | Update a validated project record (requires `ADMIN_API_KEY`) |
| `DELETE` | `/api/projects/:id` | Delete a project record (requires `ADMIN_API_KEY`) |
| `POST` | `/api/contact` | Validate and store a contact message in MongoDB |

---

## Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (or your backend host's IP).
3. Copy the connection string into `MONGODB_URI`.

### 2. Backend (Render / Railway)
1. Deploy the `server/` directory as a Node.js web service.
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Environment Variables:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform-assigned port)
   - `MONGODB_URI=<your-atlas-uri>`
   - `CLIENT_URL=https://<your-frontend-domain>`
   - `AUTO_SEED=true`

### 3. Frontend (Vercel / Netlify)
1. Deploy the `client/` directory.
2. Build Command: `npm run build`
3. Output Directory: `dist`
4. Environment Variable:
   - `VITE_API_URL=https://<your-backend-domain>`
