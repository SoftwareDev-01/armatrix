# Armatrix Team Page

A modern, professional Team Page for Armatrix built with a high-performance FastAPI backend and a premium Next.js frontend. Optimized as a Monorepo for seamless deployment.

## 🚀 Features

### Frontend
- **Modern Home Page**: A sleek dynamic entrance with mesh gradients and magnetic animations.
- **Interactive Team Directory**: Real-time fetching from the backend with smooth filtering and searching.
- **Premium UI/UX**:
  - Dark/Light Theme Support with glassmorphic cards and dynamic shadows.
  - Shimmering skeleton loading states.
  - Fully responsive and mobile-optimized layouts with touch-friendly controls.
  - Linked social icons (LinkedIn).

### Backend
- **RESTful API**: Full CRUD (Create, Read, Update, Delete) for team member management.
- **PostgreSQL Database**: Robust and reliable persistence for team data (neon.tech ready).
- **Redis Caching**: Accelerated performance using Upstash Redis.
- **Pydantic v2**: High-speed validation and serialization.
- **CORS Enabled**: Seamless communication with the Next.js frontend.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Axios, React Icons.
- **Backend**: Python, FastAPI, SQLAlchemy, PostgreSQL (psycopg2-binary), Redis, python-dotenv, Uvicorn.

## 📦 Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- PostgreSQL Database URL
- Redis Database URL

### 2. Backend Setup
```bash
cd backend

# Create your .env file
# Add: DATABASE_URL="your-postgres-url" and REDIS_URL="your-redis-url"
touch .env 

pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
- Access the API documentation at: `http://localhost:8000/docs`

### 3. Frontend Setup
```bash
cd frontend

# Create your .env.local file
# Add: NEXT_PUBLIC_API_URL="http://localhost:8000" (or your deployed backend URL)
touch .env.local

npm install
npm run dev
```
- Open your browser at: `http://localhost:3000`



## 🎨 Design Decisions

- **Adaptive Theming**: Built robust light and dark modes. The dark theme gives a "next-gen" industrial feel, while the light theme focuses on high-clarity contrast.
- **Skeleton States**: Prioritized user experience by implementing shimmer skeletons to prevent layout shift during API calls.
- **Framer Motion**: Used for subtle, non-distracting entrance and hover animations to make the site feel "alive".
- **Responsive Typography**: Engineered fluid typography that scales perfectly across devices, giving a native-app feel on mobile.

---
Built with 💙 by Yash.
