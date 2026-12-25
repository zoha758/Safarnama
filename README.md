# ✈️ Safarnama — Travel Smartly and Wisely

A full-stack **MERN** group trip planning platform with AI-powered itineraries, real-time chat, expense splitting, and photo sharing.


---

## 🚀 Features

- **AI Trip Planner** — Internal Python microservice (FastAPI + LangGraph + Gemini + weather/route tools) generates day-by-day itineraries with weather, route, and dynamic budget breakdowns
- **Real-time Group Chat** — Socket.IO powered messaging with typing indicators, emoji reactions, file/media uploads, and read receipts
- **Smart Expense Splitting** — Equal, exact, and percentage splits with automatic balance calculation, settlements, and receipt uploads
- **Itinerary Board** — AI-generated or manually editable itinerary synced live across all members
- **Photo Gallery** — Uploads via Cloudinary with automatic cover-image selection
- **Authentication** — JWT (access + refresh tokens) with refresh-token rotation and reuse detection, OTP email verification, Google OAuth, and a scoped Forgot Password flow
- **Notifications** — Real-time in-app notifications for new expenses, settlements, member joins, admin transfers, and chat
- **Trip Management** — Create trips, join via invite code or email invite, preview a trip before joining, transfer admin rights (with self-transfer and non-member safeguards)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Zustand, Socket.IO Client, React Router v6 |
| Backend | Node.js, Express.js, Socket.IO |
| Database | MongoDB + Mongoose |
| AI | Python FastAPI + LangGraph + Google Gemini |
| Weather / Route Tools | OpenWeather + a maps/route provider *(see note below)* |
| Media | Cloudinary (photos, receipts, chat media) |
| Email | Brevo (Sendinblue) API |
| Cache / Scaling | Redis (optional — falls back to in-memory Socket.IO adapter if unavailable) |
| Auth | JWT (access + refresh tokens, rotation + reuse detection), Google OAuth |
| Security | Helmet (CSP), CORS allowlist, express-rate-limit, express-validator |

> ⚠️ **Naming inconsistency found in code:** the Express-side `GET /api/v1/ai/agents/status` handler checks `process.env.GEMINI_API_KEY` and `process.env.GOOGLE_MAP_KEY`, while the AI service's documented `.env` uses `GOOGLE_API_KEY` (Gemini) and `ORS_API_KEY` (OpenRouteService). These names don't match across the two services — worth reconciling before relying on the `/agents/status` health check, since as written it will likely always report those two keys as "not configured" even when the AI service itself is working fine.

---

## 📁 Project Structure

```
safarnama/
├── client/                   # React frontend (Vite)
│   ├── src/
│   │   ├── components/       # UI components (ChatBox, ExpenseWidget, etc.)
│   │   │   └── ai/           # AI result display components
│   │   ├── pages/            # Route pages (Dashboard, TripDetails, AIPlannerPage, etc.)
│   │   ├── services/         # Axios API service modules
│   │   ├── store/            # Zustand state stores
│   │   └── hooks/            # Custom hooks (useSocket)
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                   # Express backend
│   └── src/
│       ├── config/           # DB, Cloudinary, Socket.IO setup
│       ├── controllers/      # Route handlers (auth, trip, expense, itinerary, chat, notification, ai)
│       ├── middlewares/      # auth, error handling, rate limiting, validation
│       ├── models/           # Mongoose schemas
│       ├── routes/           # Express routers
│       ├── services/
│       │   ├── orchestrator/ # Calls the internal Python AI planner service
│       │   ├── email.service.js
│       │   ├── notification.service.js
│       │   └── tripStatus.cron.js
│       ├── utils/            # Helpers (expense calc, OTP, invite code)
│       ├── app.js
│       └── index.js
│
└── ai_service/                # Python AI planning microservice (runs internally, not user-facing)
    ├── main.py                # FastAPI app
    ├── routes/                # /plan, /plan-test, /agents/status
    ├── graph/                 # LangGraph nodes/workflow (planner, critic, retry loop)
    ├── tools/                 # weather, route, budget utilities
    └── schemas/               # Request schema
```

---

## ⚙️ Prerequisites

- Node.js v18+
- Python 3.10+
- MongoDB (local or Atlas)
- A Cloudinary account
- API keys (see Environment Variables below)

---

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/safarnama.git
cd safarnama
```

### 2. Install server dependencies

```bash
cd server
npm install
```

### 3. Install client dependencies

```bash
cd ../client
npm install
```

### 4. Install AI service dependencies

```bash
cd ../ai_service
python -m venv .venv
# Windows
.venv\Scripts\activate
pip install -r requirements.txt
```

---

## 🌐 Environment Variables

### Server — `server/.env`

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/safarnama

# JWT
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=your_refresh_secret_here
JWT_REFRESH_EXPIRE=7d
JWT_RESET_SECRET=your_reset_secret_here

# Client URL (for CORS)
CLIENT_URL=http://localhost:5173

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Brevo API)
BREVO_API_KEY=your_brevo_api_key
EMAIL_FROM=Safarnama <noreply@safarnama.com>

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id

# Internal AI service endpoint (used by the orchestrator service)
PYTHON_SERVICE_URL=http://127.0.0.1:8000

# Used by GET /api/v1/ai/agents/status to report which AI keys are configured
GEMINI_API_KEY=your_gemini_api_key
OPENWEATHER_KEY=your_openweather_api_key
GOOGLE_MAP_KEY=your_google_maps_api_key

# Redis (optional — for multi-server Socket.IO scaling; falls back to in-memory adapter)
REDIS_URL=redis://localhost:6379
```

### AI Service — `ai_service/.env`

```env
# Gemini
GOOGLE_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite

# Weather + Route
OPENWEATHER_KEY=your_openweather_api_key
ORS_API_KEY=your_openrouteservice_key
```

### Client — `client/.env` (optional)

```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id  # Falls back to server-side if not set
```

---

## ▶️ Running the App

### Development

Open three terminals:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — AI Service:**
```bash
cd ai_service
# Windows
.venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

**Terminal 3 — Frontend:**
```bash
cd client
npm run dev
```

The app runs at `http://localhost:5173`, the backend at `http://localhost:5000`, and the AI service at `http://127.0.0.1:8000`.

### Production (actual deployed architecture)

Safarnama is deployed as a **single Render web service**, not three separate services:

```
                    Internet
                        │
                        ▼
                 Render Web Service
        ┌────────────────────────────────────┐
        │                                    │
        │  React (built static files)        │
        │  served by Express                 │
        │                                    │
        │  Node.js + Express                 │
        │   • Auth, REST APIs                │
        │   • Socket.IO                      │
        │   • Trip status cron job           │
        │                                    │
        │──────── Internal HTTP Call ───────▶│
        │        (127.0.0.1:8000)            │
        │                                    │
        │  Python FastAPI + LangGraph        │
        │   • Planner / Critic / Retry       │
        │                                    │
        └────────────────────────────────────┘
                 │                    │
                 ▼                    ▼
          MongoDB Atlas        External APIs
                          (Gemini, Weather, Maps/Route)
```

- Express builds and serves the React app as static files from `client/dist` (see `app.js`).
- FastAPI is never exposed to the internet — Express calls it internally via `PYTHON_SERVICE_URL` and relays the result back to the client.
- `app.set("trust proxy", 1)` is enabled so rate limiting and secure cookies work correctly behind Render's proxy.

```bash
# Build the frontend
cd client && npm run build

# Start the backend (also serves the built frontend)
cd ../server && npm start
```

---

## 📡 API Endpoints

### Auth — `/api/v1/auth`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register with name, email, password |
| POST | `/verify-otp` | Verify email OTP |
| POST | `/resend-otp` | Resend verification OTP |
| POST | `/login` | Email/password login |
| POST | `/google` | Google OAuth login (verifies Google ID token) |
| GET | `/google-client-id` | Get Google client ID |
| POST | `/forgot-password` | Send password reset OTP |
| POST | `/verify-reset-otp` | Verify reset OTP, returns a short-lived reset token |
| POST | `/reset-password` | Reset password using the reset token |
| POST | `/refresh` | Refresh access token (rotates refresh token; detects reuse) |
| POST | `/logout` | Logout (invalidates stored refresh token) |
| GET | `/me` | Get current user (with populated trips) |
| PATCH | `/update-profile` | Update name / avatar |

### Trips — `/api/v1/trips`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all user trips |
| POST | `/` | Create a new trip |
| POST | `/ai-import` | Save an AI-generated trip + full itinerary |
| POST | `/join` | Join trip via invite code |
| GET | `/invite/:code` | Preview trip by invite code |
| GET | `/:id` | Get trip by ID (members only) |
| PUT | `/:id` | Update trip (admin only) |
| DELETE | `/:id` | Delete trip (admin only) |
| DELETE | `/:id/leave` | Leave a trip (admin must transfer ownership first) |
| PATCH | `/:id/transfer-admin` | Transfer admin role to another member |
| POST | `/:id/invite-email` | Send invite via email (admin only) |
| POST | `/:id/upload` | Upload trip photo (auto-sets cover image if unset) |
| GET | `/:tripId/messages` | Get paginated chat messages (cursor-based) |
| POST | `/:tripId/messages` | Send a message (REST fallback) |

### Expenses — `/api/v1/expenses`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Add expense (equal/exact/percentage split, optional receipt) |
| GET | `/:tripId` | Get trip expenses |
| GET | `/:tripId/balances` | Get who owes whom |
| GET | `/:tripId/settlements` | Get settlements |
| POST | `/settle` | Create a settlement |
| DELETE | `/:id` | Delete expense (creator only) |

### Itinerary — `/api/v1/itinerary`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/:tripId` | Get itinerary |
| PUT | `/:tripId` | Update itinerary manually (activities auto-sorted by time) |
| POST | `/:tripId/generate` | Generate itinerary with AI |
| POST | `/:tripId/day` | Add a day |
| DELETE | `/:tripId/day/:dayIndex` | Remove a day |

### AI Planner — `/api/v1/ai`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/plan-trip` | Generate full AI trip plan (validates destination, days 1–30, people 1–50, budget tier, date format) |
| GET | `/agents/status` | Reports whether `GEMINI_API_KEY`, `OPENWEATHER_KEY`, and `GOOGLE_MAP_KEY` are set on the server *(see naming-inconsistency note above)* |

### Chat — `/api/v1/chat`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload chat media file to Cloudinary |

### Notifications — `/api/v1/notifications`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all notifications (latest 50) + unread count |
| PATCH | `/read-all` | Mark all as read |
| PATCH | `/:id/read` | Mark one as read |
| DELETE | `/:id` | Delete notification |

---

## 🗄️ Database Models

| Model | Description |
|---|---|
| `User` | Auth, profile, Google OAuth, refresh token |
| `Trip` | Title, destination, dates, members, invite code, photos, cover image |
| `Itinerary` | AI-generated or manual day-by-day plan, weather/route/budget data |
| `Expense` | Amount, category, paidBy, splits (equal/exact/percentage), receipt |
| `Settlement` | Payment records between trip members |
| `Message` | Chat messages with media support and emoji reactions |
| `Notification` | In-app notifications for trip events |
| `OTP` | Purpose-scoped (`signup` / `password_reset`) OTPs, TTL-indexed |

---

## 🔌 Socket.IO Events

Events confirmed directly from controller code are marked ✅; the rest (chat/typing/reactions) are handled in `socket.config.js`, which wasn't reviewed here, so treat their direction as documented but unverified against source.

| Event | Direction | Description |
|---|---|---|
| `join_trip` | Client → Server | Join a trip room |
| `leave_trip` | Client → Server | Leave a trip room |
| `send_message` | Client → Server | Send a chat message |
| `receive_message` | Server → Client | New message broadcast |
| `typing` / `user_typing` | Client ↔ Server | Typing indicator |
| `message_seen` | Client ↔ Server | Mark messages as read |
| `add_reaction` / `remove_reaction` / `reaction_updated` | Client ↔ Server | Emoji reactions |
| `expense_added` ✅ | **Server → Client** | Broadcast to the trip room after a new expense is added via REST |
| `itinerary_synced` ✅ | **Server → Client** | Broadcast after manual update, AI generation, or add/delete day via REST |
| `trip_photo_uploaded` ✅ | Server → Client | New photo + updated cover image sync |
| `trip_admin_transferred` ✅ | Server → Client | Admin change sync |
| `member_joined` ✅ | Server → Client | Broadcast when a user joins via invite code |
| `member_left` ✅ | Server → Client | Broadcast when a user leaves a trip |
| `new_notification` | Server → Client | Real-time notification |

> Note: earlier drafts of this README listed `expense_updated` and `itinerary_updated` as separate client-triggered events. Based on the actual controllers, expense and itinerary changes go through **REST endpoints**, which then broadcast `expense_added` / `itinerary_synced` server-side — there's no client-emitted trigger event for these two features.

---

## 🤖 AI Planning Architecture

```
Client (AIPlannerPage)
  → Node API (/api/v1/ai/plan-trip)
  → Internal call to FastAPI (same Render instance, not public)
     ├── weather tool   → OpenWeather
     ├── route tool     → maps/route provider
     ├── budget tool    → baseline estimate
     ├── planner node   → Gemini itinerary generation
     ├── critic node    → validates days/activities/budget/fields, triggers retry
     └── budget sync    → recompute totals from itinerary activity costs
  → Express (optionally saves via /api/v1/trips/ai-import)
  → React
```

If weather/route APIs are unavailable, the service still returns partial results with `available: false` while itinerary generation continues.

---

## 🔒 Security Notes (verified in code)

- **Helmet** is configured with an explicit Content Security Policy (`connectSrc`, `scriptSrc`, `imgSrc`, etc. scoped to the deployed domain, Cloudinary, and Google).
- **CORS** uses an explicit origin allowlist (`localhost:5173`, `localhost:3000`, the Render domain, `CLIENT_URL`) rather than a wildcard.
- **Rate limiting**: a global limiter is applied to `/api/v1/auth` in `app.js`; `rateLimit.middleware.js` additionally defines more granular `authLimiter`, `apiLimiter`, and `otpLimiter` presets for use on individual routes.
- **JWT**: short-lived access tokens, longer-lived refresh tokens, a **separate `JWT_RESET_SECRET`** for password-reset tokens, and **refresh-token reuse detection** (a mismatched incoming refresh token immediately invalidates the stored one and returns `TOKEN_REUSE_DETECTED`).
- **Password reset** flow issues a purpose-scoped, 10-minute JWT only after OTP verification — the password is never emailed.
- **Multer** upload errors are caught centrally, including a friendly "file too large" message at the 20MB limit.

---

## 📦 Running Tests

```bash
cd server
npm test
```

---

## 📝 Notes

- The trip status cron job (upcoming → ongoing → completed) runs daily at midnight IST.
- Redis is optional; without it (or on connection failure), Socket.IO logs the issue and continues with an in-memory adapter (single-instance only) rather than crashing the process.
- Cloudinary is required for photo uploads, chat media, and expense receipts.
- AI planning depends on the internal FastAPI service; ensure `PYTHON_SERVICE_URL` is configured and the AI service process is running alongside Express.
- See the naming-inconsistency note above regarding `/agents/status` env var names before using it as a production health check.

---

## 📄 License

MIT
