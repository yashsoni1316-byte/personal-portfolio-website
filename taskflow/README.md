# TaskFlow — Full-Stack Task Management Application

**Organize Your Work. Own Your Time.**

TaskFlow is a full-stack SaaS-style task management web application built with **React**, **Vite**, **React Router**, **Axios**, **Node.js**, **Express.js**, **MongoDB (Mongoose)**, **JWT**, **bcryptjs**, and **Socket.IO**.

---

## Project Structure

```text
taskflow/
├── .gitignore
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── AppLayout.jsx
│       │   ├── ConfirmModal.jsx
│       │   ├── KanbanBoard.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── StatCard.jsx
│       │   ├── TaskCard.jsx
│       │   ├── TaskListView.jsx
│       │   └── TaskModal.jsx
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   ├── SocketContext.jsx
│       │   └── ToastContext.jsx
│       ├── pages/
│       │   ├── DashboardPage.jsx
│       │   ├── LandingPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── ProfilePage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── TasksPage.jsx
│       ├── services/
│       │   ├── api.js
│       │   └── dateUtils.js
│       └── styles/
│           ├── dashboard.css
│           ├── global.css
│           ├── landing.css
│           └── variables.css
└── server/
    ├── .env.example
    ├── package.json
    ├── server.js
    └── src/
        ├── app.js
        ├── config/
        │   └── db.js
        ├── controllers/
        │   ├── authController.js
        │   └── taskController.js
        ├── middleware/
        │   ├── authMiddleware.js
        │   ├── errorHandler.js
        │   └── validateMiddleware.js
        ├── models/
        │   ├── Task.js
        │   └── User.js
        └── routes/
            ├── authRoutes.js
            └── taskRoutes.js
```

---

## Implemented Features

- **Authentication & Authorization**: Register, login, JWT Bearer token verification, bcryptjs password hashing, protected frontend/backend routes, and strict user-level task ownership checks.
- **Dashboard Analytics**: Displays total tasks, pending tasks, in-progress tasks, completed tasks, overdue tasks, completion percentage bar, recent tasks, and upcoming deadlines.
- **Full Task CRUD**: Create, read, update, status-change, mark completed, and delete tasks with title, description, priority (`Low`, `Medium`, `High`), status (`Pending`, `In Progress`, `Completed`), due date, and automatic created/updated timestamps.
- **Task Organization**: Live search, status & priority filters, due-date/priority/newest sorting, drag-and-drop **Kanban Board**, and structured **List View** separated into Pending/Active and Completed sections.
- **Real-Time Sync (Socket.IO)**: Authenticated per-user WebSocket rooms push `task:created`, `task:updated`, and `task:deleted` events live across open sessions.
- **Profile & Settings**: View account details and task summary, update profile info or password, and sign out.
- **Responsive Design**: Clean light SaaS interface with navy typography, blue & subtle violet accents, and a responsive mobile sidebar drawer.

---

## API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Protected | Get authenticated user's profile |
| `PUT` | `/api/auth/me` | Protected | Update profile details or password |

### Tasks (All Protected & Ownership-Verified)
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tasks/stats` | Get dashboard statistics, recent tasks & upcoming deadlines |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | List tasks (supports `search`, `status`, `priority`, `sortBy`, `order`) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `PUT` | `/api/tasks/:id` | Update a task |
| `PATCH` | `/api/tasks/:id/status` | Update task status (`Pending`, `In Progress`, `Completed`) |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Local Setup & Installation

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** connection URI

### 1. Configure & Start the Backend
```bash
cd taskflow/server
cp .env.example .env
# Edit .env and set a strong JWT_SECRET and your MONGODB_URI
npm install
npm run dev
```
The API server starts on `http://localhost:5001` (using 5001 avoids the macOS AirPlay Receiver conflict on port 5000).

### 2. Configure & Start the Frontend
```bash
cd taskflow/client
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build
```bash
cd taskflow/client
npm run build
```
