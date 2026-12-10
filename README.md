# QUEST CODE
An AI powered "bug hunting" code challenging platform. Instead if abstract algorithm, puzzles, users are shown realistic, buggy code snippets (in Python, Java, JavaScript,  C#, C++, or SQL) and have to find and fix the bug.
An LLM generates fresh challenges and grades submissions; XP, levels, streaks, and achievemnets gamify the loop.

## Stack
- FastAPI
- SQLAlchemy (SQLite by default)
- JWT auth on backend
- Gemini API for challenge generation and grading (with an offline fallback bank so it runs without a key.)
- React + Vite on frontend, React Rounter, Axios

## Quick start

### Backend
``` bash
cd backend
python3- m venv venv && source venv/bin/activate || venv\Scripts\activate
pip install -r requiremnets.txt
cp .env
uvicorn app.main:app --reload --port 8000
```
Runs at http://localhost:8000 (docs at `/docs`). 


### Frontend
```bash
cd frontend
npm install
cp .env
npm run dev
```

Runs at http://localhost:5173.

### Try it
Register an account, generate a case (pick a language + difficulty), read the buggy code, optionally reveal hints (note: each hint used trims the XP reward, so be careful), submit a fix.
Get instant AI feedback plus the canonical solution and explanation.

## What's implemented
- Auth (register/login, JWT) 
- AI challenge generation with a 3-language offline fallback bank
- AI-graded submissions with partial-credit scoring
- Graduated 3-level hint system
- XP / level / daily streaks
- Started achievements with auto-unlock logic
- Leaderboard
- Full case-file/detective-themed UI (dashboard, case list + generator, case detail, leaderboard)

## Next steps you might want
- Swap SQLite for Postgres in production
- Add more languages/topics to the offline fallback bank
- Add a learning-path / curriculum layer on top of ad-hoc challenge generation
- Deploy: e.g. backend on Fly.io/Render, front on Vercel/Netlify

## DINISO GWABENI
