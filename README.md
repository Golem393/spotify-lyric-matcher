# Spotify Extension

Your personal Spotify stats dashboard — mood playlists, listening analytics, and artist/track tournament brackets.

## Project Structure

```
spotify-ext/
├── frontend/    # Vite + React SPA (TanStack Router, TailwindCSS, shadcn/ui)
├── backend/     # FastAPI Python server (Spotify OAuth, tournament persistence)
└── supabase/    # Database schema (tournament results)
```

## Getting Started

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 3001
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # Starts Vite on  http://127.0.0.1:5173 
```

The frontend dev server proxies `/api/*` requests to the backend automatically.

### 3. Environment Variables

Copy the `.env` files in both `frontend/` and `backend/` and fill in your credentials:

- **Backend** (`.env`): Spotify client ID + secret, Supabase URL + anon key
- **Frontend** (`.env`): Spotify client ID (public), redirect URI

## Database

Run the SQL in `supabase/schema.sql` against your Supabase project to create the `tournament_results` table.
