# 🚀 Quick Start - AI-Powered Hiring Intelligence

## Prerequisites

- PostgreSQL 18 installed and running
- Node.js 18+ installed
- OpenAI API key

## 1. Database Setup

Create the database:

```bash
psql -U postgres
CREATE DATABASE gei_database;
\q
```

Run migrations:

```bash
# Main GEI schema
psql -U postgres -d gei_database -f server/src/db/schema.sql

# Hiring Intelligence tables (already included in schema.sql)
# Or run separately:
cd server
npx tsx src/db/migrate-hiring-intel.ts
```

## 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

**Minimum required configuration:**

```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/gei_database
OPENAI_API_KEY=sk-your-openai-api-key-here
HIRING_INTEL_ENABLED=true
AUTO_GENERATE_ENABLED=true
```

**Optional (but recommended):**

```env
CLEARBIT_API_KEY=your_clearbit_key  # Better company data
GITHUB_TOKEN=ghp_your_github_token  # Higher rate limits
GOOGLE_MAPS_API_KEY=your_maps_key   # Better geocoding
```

## 3. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ..
npm install
```

## 4. Start the System

### Terminal 1: Backend

```bash
cd server
npm run dev
```

You should see:

```
🚀 GEI Server running on port 5000
📊 Database storage configured (not using RAM)

🤖 AI Data Generator Status:
   OpenAI: ✓ Enabled
   Google Maps: ✗ Disabled (optional)
   Auto-Generate: ✓ Enabled

💼 Hiring Intelligence System:
   Clearbit API: ✗ Optional (company enrichment)
   GitHub Token: ✗ Optional (increases rate limits)
   SAM.gov API: ✗ Optional (RFP ingestion)
   Status: ✓ ENABLED

🚀 Starting ingestion scheduler...
⏰ Scheduled Hacker News to run every 60 minutes
⏰ Scheduled GitHub to run every 120 minutes
⏰ Scheduled RemoteOK to run every 60 minutes
...
```

### Terminal 2: Frontend

```bash
npm run dev
```

Open: **http://localhost:5173**

## 5. Usage

### Access Hiring Intelligence

1. Click **"💼 Hiring Intelligence"** in the top navigation
2. Wait 30 seconds for initial data ingestion and AI processing
3. Projects will appear with lead scores and urgency indicators

### Filter Projects

Use the filter bar:
- **Lead Score**: Hot 🔥 / Warm 🌤️ / Cold ❄️
- **Urgency**: Critical 🚨 / High ⚡ / Medium 📌 / Low 📋
- **Project Type**: Freelance / Contract / Fixed Price / Hourly / Retainer / RFP
- **Remote Only**: Toggle for remote-only projects

### View Project Details

Click on any project card to see:
- Full description
- Required skills
- Budget range
- Company information (if enriched)
- AI analysis and lead score breakdown
- Intent signals (urgency keywords)
- Direct link to original posting

### Take Action

- **View Full Post**: Opens original source (Hacker News, GitHub, etc.)
- **Save**: Mark for later review
- **Contact**: Track engagement

## 6. Monitor System Health

### Check Ingestion Status

```bash
curl http://localhost:5000/api/projects/sources/status | jq
```

### View Dashboard Stats

```bash
curl http://localhost:5000/api/projects/stats | jq
```

### Database Queries

```sql
-- Check raw data ingestion
SELECT source_id, COUNT(*) as count, MAX(fetched_at) as last_fetch
FROM raw_projects
GROUP BY source_id;

-- Check processed projects
SELECT 
  project_type,
  urgency,
  COUNT(*) as count,
  AVG(ls.total_score) as avg_score
FROM project_classifications pc
LEFT JOIN lead_scores ls ON ls.project_id = pc.id
GROUP BY project_type, urgency;

-- View hot leads
SELECT 
  pc.title,
  pc.project_type,
  pc.urgency,
  ls.total_score,
  ls.score_tier,
  ec.name as company_name
FROM project_classifications pc
LEFT JOIN lead_scores ls ON ls.project_id = pc.id
LEFT JOIN enriched_companies ec ON ec.id = pc.company_id
WHERE ls.score_tier = 'hot'
ORDER BY ls.total_score DESC
LIMIT 10;
```

## 7. Troubleshooting

### No projects appearing?

**Check backend logs:**
```bash
# Look for errors in the terminal running the server
# Should see: "🔄 Running ingestion for src_hackernews_jobs..."
```

**Verify ingestion is running:**
```bash
curl http://localhost:5000/api/projects/sources/status
# Check "last_fetched" timestamps
```

**Check database:**
```sql
-- Should have raw data
SELECT COUNT(*) FROM raw_projects WHERE processed = FALSE;

-- Should have classifications
SELECT COUNT(*) FROM project_classifications;
```

### AI processing failing?

**Check OpenAI API key:**
```bash
# In .env file
echo $OPENAI_API_KEY
```

**Check backend logs for errors:**
```
❌ Pipeline error: OpenAI API key not found
# Fix: Add OPENAI_API_KEY to .env
```

**Manually trigger processing:**
```bash
curl -X POST http://localhost:5000/api/projects/process
```

### Rate limit issues?

**GitHub rate limited:**
```
❌ GitHub: Rate limit hit
```
- Add `GITHUB_TOKEN` to `.env` to increase from 60/hour to 5000/hour

**Update ingestion intervals:**
```sql
UPDATE data_sources 
SET fetch_interval_minutes = 120  -- Slow down
WHERE id = 'src_hackernews_jobs';
```

## 8. Testing the System

### Test ingestion manually:

```bash
# Backend provides test endpoints (if implemented)
curl -X POST http://localhost:5000/api/projects/ingest/hackernews
```

### Sample data:

The first run will:
1. Fetch latest "Who is hiring?" thread from Hacker News (10-30 sec)
2. Search GitHub for hiring issues (5-15 sec)
3. Fetch RemoteOK jobs (5-10 sec)
4. Process with AI (30-60 sec per batch of 10)
5. Display in dashboard

**Expected timeline:**
- **2 minutes**: First raw data appears
- **3-5 minutes**: First classified projects with scores
- **10 minutes**: 50-100 projects loaded
- **1 hour**: 200-500 projects from all sources

## 9. Next Steps

1. **Add more API keys** for better data:
   - Clearbit for company enrichment
   - GitHub token for higher rate limits
   - SAM.gov for government RFPs

2. **Customize lead scoring** in `server/src/services/hiringAgents/leadScoringAgent.ts`

3. **Add more data sources** by creating new ingestion services

4. **Set up alerts** for hot leads (future feature)

5. **Export projects** to CSV/JSON for external tools

## 10. API Examples

### Get hot leads:
```bash
curl "http://localhost:5000/api/projects?scoreTier=hot&limit=10" | jq
```

### Get remote Python jobs:
```bash
curl "http://localhost:5000/api/projects?remote=true&skills=python" | jq
```

### Get critical urgency projects:
```bash
curl "http://localhost:5000/api/projects?urgency=critical" | jq
```

### Get freelance projects with budget > $5000:
```bash
curl "http://localhost:5000/api/projects?projectType=freelance&budgetMin=5000" | jq
```

## 📚 Documentation

- **Full documentation**: See [HIRING_INTELLIGENCE.md](HIRING_INTELLIGENCE.md)
- **API reference**: See [API.md](API.md) (if exists)
- **Architecture**: See [ARCHITECTURE.md](ARCHITECTURE.md) (if exists)

## 🆘 Support

Issues? Check:
1. Backend terminal for errors
2. Database connection (`psql -U postgres -d gei_database`)
3. OpenAI API key validity
4. Port availability (5000, 5173)

---

**Happy hiring! 🚀**
