# 🚀 Quick Start - Hiring Intelligence System

## Current Status ✅

**System is LIVE and RUNNING!**

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: 165 projects ingested

## How to Access

### View Hiring Intelligence Dashboard

1. Open browser: **http://localhost:3000**
2. Click **"💼 Hiring Intelligence"** in top navigation
3. Browse 165+ job opportunities with AI-powered lead scoring

### Switch Back to Business Dashboard

Click **"Business Dashboard"** button in navigation

## What's Working Right Now

✅ **Data Ingestion**
- GitHub: 80 issues ingested
- HackerNews: ~85 job postings collected
- Runs automatically every 60-240 minutes

✅ **Database**
- 165 projects stored
- 155 awaiting AI processing
- Full schema with 8 tables

✅ **Backend API**
- All 5 endpoints operational
- Filters, pagination, stats working

✅ **Frontend**
- Full dashboard with project cards
- Lead score badges (Hot/Warm/Cold)
- Filters: type, urgency, budget, skills, remote
- Pagination (20 items per page)

## API Quick Reference

```bash
# Get all projects (with optional filters)
curl http://localhost:5000/api/projects

# Hot leads only
curl "http://localhost:5000/api/projects?scoreTier=hot"

# Remote jobs only
curl "http://localhost:5000/api/projects?remote=true"

# Dashboard stats
curl http://localhost:5000/api/projects/stats

# Single project details
curl http://localhost:5000/api/projects/{id}

# Track engagement
curl -X POST http://localhost:5000/api/projects/{id}/engage \
  -H "Content-Type: application/json" \
  -d '{"action": "view"}'

# Check ingestion status
curl http://localhost:5000/api/projects/sources/status
```

## Enable AI Processing (Optional)

Currently, projects are collected but not yet AI-analyzed due to missing OpenAI API key.

**To enable AI features:**

1. Get API key from https://platform.openai.com/api-keys
2. Add to `server/.env`:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Restart backend server

**AI Features (when enabled):**
- 🔍 Extract structured data (title, company, budget, location, skills)
- 🏷️ Classify project type (Freelance/Full-time/Contract)
- 🎯 Detect urgency and hiring intent
- 🏢 Enrich company information
- ⭐ Calculate lead scores (0-100) with explanations

## Project Structure

```
├── server/
│   ├── src/
│   │   ├── db/
│   │   │   ├── schema-hiring.sql          # Database tables
│   │   │   └── migrate-hiring-intel.ts    # Migration script
│   │   ├── services/
│   │   │   ├── hiringAgents/              # 5 AI agents
│   │   │   ├── ingestion/                 # 6 data sources
│   │   │   └── pipeline/                  # AI processing pipeline
│   │   ├── routes/
│   │   │   └── projects.ts                # API endpoints
│   │   └── index.ts                       # Main server
│   └── .env                               # Environment variables
│
├── components/
│   ├── ProjectsBoard.tsx                  # Main hiring dashboard
│   └── Navigation.tsx                     # Nav with view toggle
│
├── App.tsx                                # Root component with routing
│
└── IMPLEMENTATION_COMPLETE.md             # Full documentation
```

## Troubleshooting

### Frontend not loading?
Check if Vite is running:
```bash
npm run dev
```

### Backend not responding?
Check if server is running:
```bash
cd server
npm run dev
```

### Want to see raw data?
```bash
cd server
npx tsx src/db/check-projects.ts
```

### Need to reset data?
```bash
cd server
npx tsx src/db/migrate-hiring-intel.ts
```

## Available Filters (Frontend)

- **Lead Score:** Hot (75+) | Warm (50-74) | Cold (0-49)
- **Urgency:** High | Medium | Low
- **Project Type:** Freelance | Full-time | Contract
- **Remote:** Yes/No toggle
- **Budget:** Min/Max range
- **Skills:** Comma-separated keywords
- **Pagination:** 20 items per page

## Data Sources Schedule

| Source           | Interval     | Status      |
|-----------------|--------------|-------------|
| HackerNews      | 60 minutes   | ✅ Working  |
| GitHub Issues   | 120 minutes  | ✅ Working  |
| RemoteOK        | 180 minutes  | ⚠️ Errors   |
| WeWorkRemotely  | 180 minutes  | Configured  |
| SAM.gov         | 240 minutes  | Configured  |
| TED Europa      | 240 minutes  | Configured  |

## Key Metrics

- **Total Projects:** 165
- **Unprocessed:** 155
- **Processed:** 10
- **Data Sources:** 6 configured, 2 actively working
- **API Endpoints:** 5
- **AI Agents:** 5 (awaiting API key)

## Next Steps

1. ✅ **System is operational** - You can browse projects now!
2. 🔑 Add OpenAI API key to enable AI scoring
3. 🐛 Fix RemoteOK timestamp parsing issue
4. 📦 Install `lucide-react` for icons
5. 🔧 Add API keys for other data sources (optional)

---

**Need help?** See [IMPLEMENTATION_COMPLETE.md](IMPLEMENTATION_COMPLETE.md) for detailed documentation.
