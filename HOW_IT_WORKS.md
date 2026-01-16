# How the Hiring Intelligence System Works

## System Overview

The AI-Powered Hiring Intelligence System is a **separate module** running inside the Global Economic Intelligence platform. It collects project opportunities, job postings, and RFPs from multiple sources, then uses AI to analyze, classify, and score them as potential leads.

## Current Database Status

```
✅ 174 Raw Projects Collected
   - 94 from Hacker News "Who is hiring"
   - 80 from GitHub Hiring Issues
   
⚠️  84 Unprocessed Items (waiting for AI)

❌ 0 Projects Displayed (no AI processing yet)
```

## Architecture: 4-Stage Pipeline

### Stage 1: DATA INGESTION (✅ WORKING)
**What it does:** Scrapes and collects hiring opportunities from 6 data sources

**Active Sources:**
- ✅ **Hacker News** - Monthly "Who is hiring" threads (94 items)
- ✅ **GitHub** - Issues tagged with "hiring" (80 items)

**Configured but Inactive:**
- ⚠️ **RemoteOK** - Has date parsing errors
- ⚠️ **We Work Remotely** - Needs API key
- ⚠️ **SAM.gov** - US Government contracts (needs API key)
- ⚠️ **TED Europa** - EU procurement (needs scraping logic)

**How it works:**
1. Every 60-240 minutes, scheduler triggers ingestion services
2. Each service fetches data from its source
3. Raw data stored in `raw_projects`, `raw_jobs`, or `raw_rfps` table
4. Items marked as `processed = false`

**Location:** `server/src/services/ingestion/`

### Stage 2: AI DETECTION (❌ NOT RUNNING)
**What it does:** Determines if raw text actually contains a hiring opportunity

**AI Agent:** Detection Agent (GPT-4-turbo-preview)
- Analyzes raw content (posts, issues, job listings)
- Returns: `isHiring: true/false`
- Filters out false positives (discussion threads, bug reports, etc.)

**Why it's not running:** Requires OpenAI API key

**Location:** `server/src/services/ai/agents/detectionAgent.ts`

### Stage 3: AI CLASSIFICATION (❌ NOT RUNNING)
**What it does:** Extracts structured data from confirmed hiring posts

**AI Agent:** Classification Agent (GPT-4-turbo-preview)
- Extracts: project title, description, skills required
- Determines: budget range, location, remote status
- Classifies: project type (web, mobile, data, etc.)
- Assesses: urgency level (critical, high, medium, low)
- Output stored in `project_classifications` table

**Location:** `server/src/services/ai/agents/classificationAgent.ts`

### Stage 4: AI ENRICHMENT & SCORING (❌ NOT RUNNING)
**What it does:** Enhances data and calculates lead quality scores

**Three AI Agents:**

1. **Intent Agent** - Detects buying signals
   - Identifies phrases like "urgent need", "starting ASAP", "high budget"
   - Output: intent signals array

2. **Enrichment Agent** - Researches companies
   - Looks up company details (size, industry, domain)
   - Validates email addresses
   - Output stored in `enriched_companies` table

3. **Scoring Agent** - Calculates lead quality
   - Scores based on: urgency (40%), budget (35%), freelancer-friendliness (25%)
   - Assigns tier: HOT (80-100), WARM (60-79), COLD (0-59)
   - Output stored in `lead_scores` table

**Location:** `server/src/services/ai/agents/`

## Why No Projects Are Showing

The frontend queries the `/api/projects` endpoint, which pulls from:
```sql
SELECT * FROM project_classifications
LEFT JOIN lead_scores ON lead_scores.project_id = project_classifications.id
```

**Current state:**
- ✅ 174 items in `raw_projects` (collected successfully)
- ❌ 0 items in `project_classifications` (AI hasn't processed them)
- ❌ 0 items in `lead_scores` (no scores generated)

**Result:** API returns empty array `[]` → Frontend displays "No projects found"

## How to Fix: Enable AI Processing

### Option 1: Add OpenAI API Key (Recommended)

1. Get an OpenAI API key from https://platform.openai.com/api-keys

2. Add to `server/.env`:
```env
OPENAI_API_KEY=sk-your-key-here
```

3. Restart backend:
```bash
cd server
$env:HIRING_INTEL_ENABLED="true"
npm run dev
```

4. AI pipeline will automatically:
   - Process 84 unprocessed items within 5 minutes
   - Run every 5 minutes to process new items
   - Display results in frontend

**Expected cost:** ~$0.50-2.00 to process 84 items (GPT-4-turbo is $10/1M tokens)

### Option 2: Manual Testing

If you don't want to enable AI, you can manually insert test data:

```sql
-- Insert a test classification
INSERT INTO project_classifications (
  id, source_table, source_id, project_type, title, description,
  skills_required, budget_min, budget_max, budget_currency,
  remote_allowed, urgency, classified_at
) VALUES (
  'test-project-1', 'raw_projects', 
  (SELECT id FROM raw_projects LIMIT 1),
  'web_development',
  'Full Stack Developer Needed',
  'Looking for experienced full stack developer to build SaaS platform',
  ARRAY['react', 'node.js', 'postgresql'],
  5000, 15000, 'USD',
  true, 'high',
  NOW()
);

-- Insert a test score
INSERT INTO lead_scores (
  id, project_id, total_score, score_tier,
  urgency_score, budget_score, freelancer_friendly_score
) VALUES (
  'test-score-1', 'test-project-1',
  85, 'hot', 35, 30, 20
);
```

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│ STAGE 1: INGESTION (✅ Active)                              │
│                                                              │
│  HackerNews ──┐                                             │
│  GitHub ──────┼──► [raw_projects] (174 items)              │
│  RemoteOK ────┘    [processed = false]                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│ STAGE 2: AI DETECTION (❌ Needs OpenAI Key)                 │
│                                                              │
│  Detection Agent ──► filters true hiring posts              │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│ STAGE 3: AI CLASSIFICATION (❌ Needs OpenAI Key)            │
│                                                              │
│  Classification Agent ──► [project_classifications] (0)     │
│                           extracts structured data           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│ STAGE 4: AI ENRICHMENT & SCORING (❌ Needs OpenAI Key)      │
│                                                              │
│  Intent Agent ──────► [project_classifications.intent]      │
│  Enrichment Agent ──► [enriched_companies] (0)              │
│  Scoring Agent ──────► [lead_scores] (0)                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│ API & FRONTEND (⚠️ Shows empty because no classified data)  │
│                                                              │
│  GET /api/projects ──► ProjectsBoard component              │
│  returns [] because project_classifications is empty        │
└─────────────────────────────────────────────────────────────┘
```

## Scheduler & Pipeline

**Ingestion Scheduler:**
- Runs every 60-240 minutes (varies by source)
- Collects new opportunities
- Stores in raw tables

**AI Processing Pipeline:**
- Runs every 5 minutes (when OpenAI key is present)
- Processes up to 50 unprocessed items per run
- Updates `processed = true` when done

**Location:** `server/src/index.ts` (lines 32-40)

## API Endpoints

All endpoints are at `http://localhost:5000/api/projects/`

1. **GET /api/projects** - List filtered projects
   - Query params: projectType, urgency, scoreTier, remote, skills, page, limit
   - Returns: Array of classified projects with scores

2. **GET /api/projects/stats** - Dashboard statistics
   - Returns: Total projects, hot/warm/cold counts, urgency breakdown

3. **GET /api/projects/:id** - Single project details
   - Returns: Full project with classification and score

4. **GET /api/projects/filters** - Available filter options
   - Returns: Unique values for projectType, skills, countries

5. **GET /api/projects/export** - Export projects as CSV
   - Query params: Same as /api/projects
   - Returns: CSV file download

## Frontend Components

**ProjectsBoard** (`components/ProjectsBoard.tsx`)
- Main dashboard for Hiring Intelligence
- Filters: Project type, urgency, score tier, remote, skills
- Stats cards: Total projects, hot/warm/cold leads, critical urgency
- Project cards: Display classified opportunities with scores
- Pagination: 20 items per page

**Navigation Toggle:**
- Button: "Business Dashboard" vs "💼 Hiring Intelligence"
- Switches between original GEI and hiring module
- Both systems run simultaneously

## Next Steps

1. **Add OpenAI API key** to enable AI processing
2. **Wait 5 minutes** for pipeline to process 84 items
3. **Refresh frontend** to see projects appear
4. **Monitor costs** at https://platform.openai.com/usage

Estimated processing time: 5-10 minutes for 84 items
Estimated cost: $0.50-2.00 (GPT-4-turbo pricing)

## Troubleshooting

**"No projects found" in frontend:**
- ✅ Backend running? (port 5000)
- ✅ OpenAI API key set?
- ✅ Wait 5 minutes after adding key
- ✅ Check terminal for AI processing logs

**Ingestion errors:**
- RemoteOK has date parsing issues (known bug)
- Other sources need API keys or scraping setup
- Check `server/src/services/ingestion/` for configuration

**Database checks:**
```bash
cd server
npx tsx src/db/check-hiring-data.ts
```

This will show exactly what's in the database and what's missing.
