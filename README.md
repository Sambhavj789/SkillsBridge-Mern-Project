# SkillsBridge

**SkillsBridge** is a full-stack freelancing marketplace where clients post projects and freelancers discover work, submit proposals, and get hired. It connects clients who need work done with freelancers who have the right skills.

Built with the **MERN stack** (MongoDB, Express.js, React, Node.js).

---

## ✨ Features

### For Clients
- Register and log in securely
- Post new projects with title, description, budget, category, required skills, and deadline
- View all their posted projects along with received proposals/applicants
- Review freelancer profiles and portfolios
- Accept a proposal to create a contract (project moves to `in-progress`)
- Mark a project as `completed`
- Browse freelancers on **Find Talent**
- Update/delete project API endpoints exist in the backend (edit/delete UI not built yet)

### For Freelancers
- Discover open projects on **Find Work** with search, category filters, and pagination
- View detailed project information
- Apply to projects with a bid amount, estimated completion days, and proposal text
- Track all submitted applications on **My Applications**
- View freelancer profiles with skills, hourly rate, experience, portfolio, and resume

### For Everyone
- Browse projects and freelancers without logging in
- Responsive layout with mobile navigation menu (including Log In / Sign Up on mobile)
- Bookmark projects on **Find Work** and **Project Details** (saved in browser `localStorage`)
- Public **How It Works** page
- 404 page for unknown routes
- "Become a Freelancer" flow for client accounts (upgrades role from `client` → `freelancer`; existing freelancers cannot re-apply)
- JWT authentication via secure `httpOnly` cookies
- Role-based route protection on both frontend and backend

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, Axios, Lucide React, CSS Modules |
| **Backend** | Node.js, Express 5, Mongoose 9, MongoDB |
| **Auth** | JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser` |
| **File Uploads** | Multer (profile pictures & resumes stored in `backend/uploads/`) |
| **Dev Tools** | Nodemon, ESLint |

---

## 📁 Project Structure

```
SkillsBridge/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db/
│   │   │   │   └── connectToDB.js       # MongoDB connection
│   │   │   └── upload.js                # Multer disk storage config
│   │   ├── controllers/
│   │   │   ├── authControllers.js       # Register, login, logout, getMe
│   │   │   ├── freelancerControllers.js # Freelancer profile & applications
│   │   │   └── projectControllers.js    # Projects, proposals, contracts
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js        # Verifies JWT from cookies
│   │   │   ├── roleCheckMiddleware.js   # Role-based access (client/freelancer)
│   │   │   └── errorMiddleware.js       # Centralized error handler
│   │   ├── models/
│   │   │   ├── User.js                  # User account & role
│   │   │   ├── Freelancer.js            # Freelancer profile
│   │   │   ├── Projects.js              # Client projects
│   │   │   ├── Proposals.js             # Freelancer proposals/bids
│   │   │   └── Contract.js              # Contract on accepted proposal
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── freelancerRoutes.js
│   │   │   └── projectRoutes.js
│   │   ├── utils/
│   │   │   ├── asyncHandler.js          # Wraps async controllers for error handling
│   │   │   └── refreshToken.js          # Re-issues JWT cookie
│   │   └── server.js                    # Express app entry point
│   ├── uploads/                         # Uploaded files (gitignored)
│   ├── .env                             # Local environment variables (gitignored)
│   ├── .env-example                     # Sample env keys for reference
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/api.jsx                  # Axios instance with credentials
│   │   ├── assets/                      # Images and static assets
│   │   ├── components/
│   │   │   ├── AddProjectModel.jsx      # Create project modal
│   │   │   ├── ApplyProjectModel.jsx    # Submit proposal modal
│   │   │   ├── Header.jsx               # Responsive navigation bar with mobile menu
│   │   │   └── UserAvatar.jsx           # Avatar component
│   │   ├── context/UserContext.jsx      # Auth state (login, register, logout, getMe)
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── FindWork.jsx             # Browse & search projects
│   │   │   ├── FindTalent.jsx           # Browse freelancers
│   │   │   ├── HowItWorks.jsx
│   │   │   ├── ProjectDetails.jsx
│   │   │   ├── FreelancerProfile.jsx
│   │   │   ├── BecomeFreelancer.jsx     # Create freelancer profile
│   │   │   ├── MyProjects.jsx           # Client's projects & applicants
│   │   │   ├── MyApplications.jsx       # Freelancer's proposals
│   │   │   └── NotFound.jsx             # 404 page
│   │   ├── protectedRoutes/
│   │   │   ├── ProtectedRoute.module.css
│   │   │   ├── RoleBasedProtectedRoutes.jsx
│   │   │   └── WithoutLoginAccessRoutes.jsx
│   │   ├── utils/bookmarks.js           # localStorage bookmark helpers
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env-example
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

### 1. Clone the repository

```bash
git clone <repository-url>
cd SkillsBridge
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` using `.env-example` as reference:

```env
PORT = 4400
MONGO_URL = "mongodb://localhost:27017/freelancing-platform"
JWT_SECRET = "your-secret-key"
JWT_EXPIRY = "7d"
MODE = "development"
FRONTEND_URL = "http://localhost:5173"
```

The `uploads/` folder inside `backend/` is created automatically on server start if it doesn't exist (Multer saves uploaded files there).

Start the backend server:

```bash
npm run dev      # development with nodemon
# or
npm start        # production
```

The API will be available at `http://localhost:4400`.  
Health check: `http://localhost:4400/health`

### 3. Setup the Frontend

```bash
cd ../frontend
npm install
```

Create a `.env` file in `frontend/` using `.env-example` as reference:

```env
VITE_API_URL = "http://localhost:4400"
```

Start the Vite dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server listens on | `4400` |
| `MONGO_URL` | MongoDB connection string | `mongodb://localhost:27017/freelancing-platform` |
| `JWT_SECRET` | Secret used to sign JWT tokens | `your-secret-key` |
| `JWT_EXPIRY` | JWT token validity period | `7d` |
| `MODE` | App mode (`development` / `production`); controls cookie security and CORS | `development` |
| `FRONTEND_URL` | Allowed frontend origin in production | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend server | `http://localhost:4400` |

> **Note:** `.env` files are gitignored. Never commit real secrets.

---

## 📡 API Endpoints

All API routes are prefixed with `/api/v1`. Authentication is handled via a `token` cookie.

### Auth — `/api/v1/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/register` | Public | Register a new user (default role: `client`) |
| `POST` | `/login` | Public | Log in and set JWT cookie |
| `POST` | `/logout` | Public | Clear auth cookie |
| `GET` | `/me` | Authenticated | Get current logged-in user |

### Freelancer — `/api/v1/freelancer`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/active` | Client (auth) | Create freelancer profile (`multipart/form-data`: optional `profilePic` and `resume`); upgrades user role to `freelancer` and refreshes JWT cookie |
| `GET` | `/` | Public | List all freelancers |
| `GET` | `/my-applications` | Freelancer (auth) | Get all proposals submitted by the logged-in freelancer |
| `GET` | `/:id` | Public | Get a single freelancer profile |

### Projects — `/api/v1/projects`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/` | Authenticated | Create a new project |
| `PUT` | `/` | Authenticated | Update a project (by `projectId` in body) |
| `DELETE` | `/` | Authenticated | Delete a project (by `projectId` in body) |
| `GET` | `/my-projects` | Authenticated | Get client's projects with applicants/proposals |
| `GET` | `/?page=&limit=&search=&category=` | Public | List `pending` projects (paginated, searchable, filterable) with proposals count per project |
| `GET` | `/:projectId` | Public | Get single project details with client info |
| `POST` | `/apply` | Freelancer (auth) | Apply to a project with proposal details |
| `POST` | `/accept` | Client (auth) | Accept a proposal and create a contract |
| `POST` | `/mark-complete` | Client (auth) | Mark project and contract as `completed` |

### Other
- `GET /health` — Server health check
- `GET /uploads/:filename` — Static access to uploaded files

---

## 🗄️ Database Models

| Model | Collection | Key Fields |
|---|---|---|
| **User** | `users` | `name`, `email`, `password` (hashed), `role` (`client` / `freelancer` / `admin`), `isActive` |
| **Freelancer** | `freelancers` | `user` (ref), `bio`, `skills[]`, `hourlyRate`, `experience`, `projects[]`, `profilePic`, `resume`, `location`, `expertise` |
| **Projects** | `projects` | `client` (ref), `title`, `description`, `budget`, `category`, `requiredSkills[]`, `status` (`pending` / `in-progress` / `completed`), `deadline` |
| **Proposals** | `proposals` | `project` (ref), `freelancer` (ref), `bidAmount`, `completeDays`, `proposalText`, `status` (`pending` / `accept` / `reject`) |
| **Contract** | `contracts` | `freelancer` (ref), `client` (ref), `proposal` (ref), `aggredAmount`, `status` (`active` / `completed` / `cancelled`) |

---

## 🧭 User Flow

1. **Register** → account is created with the `client` role.
2. **Client posts a project** → project status starts as `pending`.
3. **Freelancer applies** → proposal is created with status `pending`.
4. **Client accepts a proposal** → project becomes `in-progress`, proposal becomes `accept`, and a contract is created with status `active`.
5. **Client marks the project complete** → project and contract both become `completed`.
6. **A client can become a freelancer** → via `/become-freelancer`, which creates their freelancer profile and updates their role to `freelancer` (a new JWT cookie is issued and the frontend refreshes user state).

---

## 🖥️ Frontend Routes

| Route | Access | Page |
|---|---|---|
| `/` | Public | Home |
| `/login` | Guests only | Login |
| `/register` | Guests only | Register |
| `/find-work` | Public | Browse projects |
| `/project/:projectId` | Client / Freelancer | Project details |
| `/how-it-works` | Public | How It Works |
| `/find-talent` | Public | Browse freelancers |
| `/become-freelancer` | Client | Create freelancer profile |
| `/freelancer/:id` | Client / Freelancer | Freelancer profile |
| `/my-projects` | Client | Manage own projects & applicants |
| `/my-applications` | Freelancer | View submitted proposals |
| `*` | Public | 404 Not Found page |

> Protected routes show a loading state while auth is checked. Unauthenticated users are redirected to `/login` and sent back to the requested page after logging in; logged-in users with the wrong role are redirected to `/`.

---

## 📜 Available Scripts

### Backend
| Command | Description |
|---|---|
| `npm run dev` | Start server with nodemon (auto-restart) |
| `npm start` | Start server with Node |

### Frontend
| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 📌 Notes

- Uploaded files (`profilePic`, `resume`) are saved to `backend/uploads/` (folder auto-created if missing) and served publicly at `/uploads`.
- Bookmarks are stored only in the browser's `localStorage` (key: `skillsbridge_bookmarks`), not in the database.
- CORS is configured with `credentials: true`; in development any origin is allowed, while in production only `FRONTEND_URL` is allowed.
- In production (`MODE=production`), the auth cookie is set with `secure: true` and `sameSite: "none"` (requires HTTPS).
- Payment integration is not implemented yet — contracts currently only track the agreed amount (`aggredAmount`) and status.
