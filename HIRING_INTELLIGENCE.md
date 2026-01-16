# 💼 Hiring Intelligence System

## Overview

The **AI-Powered Project & Hiring Intelligence System** is now integrated into the Global Economic Intelligence (GEI) platform. It detects freelance, contract, and project opportunities from public sources globally using AI agents.

## ✨ Features

### 🤖 5 AI Agents

1. **Project Detection Agent** - Extracts structured data from raw text
2. **Classification Agent** - Categorizes into freelance/contract/agency/fixed-price/hourly/retainer/rfp
3. **Intent Detection Agent** - Identifies urgency signals (ASAP, urgent, MVP, migration)
4. **Enrichment Agent** - Finds public company data (NO personal emails, only public company contacts)
5. **Lead Scoring Agent** - Calculates 0-100 score from 5 weighted components

### 📊 Lead Scoring System

Scores are calculated from:
- **Urgency Score** (30%) - How soon they need someone
- **Budget Score** (25%) - Budget adequacy  
- **Freelancer Friendly Score** (20%) - Suitable for solo freelancers
- **Repeat Likelihood Score** (15%) - Potential for ongoing work
- **Location Flexibility Score** (10%) - Remote/location flexibility

**Tiers:**
- 🔥 **Hot** (75-100): High priority, excellent opportunities
- 🌤️ **Warm** (50-74): Good opportunities worth pursuing
- ❄️ **Cold** (0-49): Low priority or not ideal

### 🌐 Data Sources

6 public data sources configured:

1. **Hacker News** - "Who is hiring?" threads (60 min interval)
2. **GitHub Issues** - Searching for hiring keywords (120 min interval)
3. **RemoteOK** - Remote job board API (60 min interval)
4. **We Work Remotely** - Remote jobs (60 min interval)
5. **SAM.gov** - US Government RFPs (240 min interval)
6. **TED Europa** - EU Procurement (240 min interval)

### 🛡️ Compliance

- **NO personal email harvesting**
- **NO scraping protected marketplaces**
- **Only public company emails** (info@, careers@, contact@, hello@, jobs@)
- **Enterprise-safe & scalable**
- **GDPR/Privacy compliant**

## 🚀 Getting Started

### 1. Database Migration

The hiring intelligence tables were created during initial setup:

```bash
cd server
npx tsx src/db/migrate-hiring-intel.ts
```

### 2. Environment Variables

Add to `.env`:

```bash
# Required for AI processing
OPENAI_API_KEY=your_openai_api_key

# Optional: Enables hiring intelligence ingestion
HIRING_INTEL_ENABLED=true

# Optional: Company enrichment (improves data quality)
CLEARBIT_API_KEY=your_clearbit_api_key

# Optional: Increases GitHub rate limits
GITHUB_TOKEN=your_github_token

# Optional: US Government RFP access
SAM_GOV_API_KEY=your_sam_gov_api_key
```

### 3. Start the System

The hiring intelligence system runs automatically when the backend starts:

```bash
cd server
npm run dev
```

**What happens:**
- Ingestion scheduler starts (fetches from 6 data sources)
- AI processing pipeline runs every 5 minutes
- Projects are classified and scored automatically

### 4. Access the Dashboard

Open the GEI frontend and click **"💼 Hiring Intelligence"** in the navigation.

## 📋 Database Schema

### Core Tables

- **data_sources** - Registry of ingestion sources with rate limits
- **raw_projects** - Unprocessed project data from Hacker News, GitHub
- **raw_jobs** - Job board listings (RemoteOK, WeWorkRemotely)
- **raw_rfps** - Government RFPs (SAM.gov, TED Europa)
- **enriched_companies** - Public company data only
- **project_classifications** - AI-classified projects with extracted data
- **lead_scores** - 0-100 scoring with tier (hot/warm/cold)
- **project_engagement** - User interaction tracking (viewed, saved, applied)

## 🔌 API Endpoints

### Projects

```
GET  /api/projects              - Filtered list with pagination
GET  /api/projects/stats        - Dashboard statistics
GET  /api/projects/:id          - Detailed project view
POST /api/projects/:id/engage   - Track engagement (view/save/apply)
GET  /api/projects/sources/status - Ingestion status
```

### Query Parameters

```
?projectType=freelance    - Filter by type
?urgency=critical         - Filter by urgency
?scoreTier=hot           - Filter by lead score
?remote=true             - Remote only
?country=USA             - Filter by country
?budgetMin=5000          - Minimum budget
?budgetMax=50000         - Maximum budget
?skills=python,react     - Filter by skills
?page=1&limit=20         - Pagination
```

## 🎯 Usage Examples

### Filter Hot Leads

```bash
curl "http://localhost:5000/api/projects?scoreTier=hot&urgency=critical"
```

### Get Dashboard Stats

```bash
curl "http://localhost:5000/api/projects/stats"
```

### Remote Python Jobs

```bash
curl "http://localhost:5000/api/projects?remote=true&skills=python"
```

## 🛠️ Architecture

### Ingestion Flow

```
Data Sources → Ingestion Services → raw_* tables → AI Pipeline → project_classifications + lead_scores
```

### AI Processing Pipeline

1. **Detect** - Extract structured data from raw text
2. **Classify** - Determine project type and freelancer-friendliness
3. **Intent** - Identify urgency and decision stage
4. **Enrich** - Find public company data
5. **Score** - Calculate 0-100 lead score

### Scheduling

- **Ingestion**: Based on `fetch_interval_minutes` per source (60-240 min)
- **AI Processing**: Every 5 minutes for new raw data
- **Backend**: Runs automatically when server starts

## 📊 Frontend Components

### ProjectsBoard.tsx

Main dashboard showing:
- Stats cards (Total Projects, Hot Leads, High Urgency, Remote Projects)
- Filters (Score Tier, Urgency, Project Type, Remote)
- Project cards with:
  - Lead score and tier badge
  - Urgency indicator
  - Company information
  - Budget and location
  - Skills required
  - AI analysis explanation
  - Intent signals
  - Actions (View, Save, Contact)
- Pagination

### Navigation Integration

Toggle between:
- **Business Dashboard** - Original GEI business intelligence
- **💼 Hiring Intelligence** - New project discovery system

## 🔧 Configuration

### Adjust Ingestion Intervals

Update `fetch_interval_minutes` in database:

```sql
UPDATE data_sources 
SET fetch_interval_minutes = 30 
WHERE id = 'src_hackernews_jobs';
```

### Disable a Data Source

```sql
UPDATE data_sources 
SET is_active = FALSE 
WHERE id = 'src_github_issues';
```

### Adjust Lead Scoring Weights

Edit `server/src/services/hiringAgents/leadScoringAgent.ts`:

```typescript
private weights = {
  urgency: 0.30,          // 30% - How soon they need someone
  budget: 0.25,           // 25% - Budget adequacy
  freelancerFriendly: 0.20, // 20% - Suitable for solo freelancers
  repeatLikelihood: 0.15,  // 15% - Potential for ongoing work
  locationFlexibility: 0.10 // 10% - Remote/location flexibility
};
```

## 📈 Performance

- **Batch Processing**: AI agents process in batches of 5 for rate limit management
- **Idempotent Inserts**: ON CONFLICT DO NOTHING prevents duplicates
- **Indexed Queries**: Optimized indexes on urgency, score_tier, project_type, remote_allowed
- **Pagination**: Default 20 items per page for fast loading

## 🎓 Best Practices

1. **Monitor ingestion status**: Check `/api/projects/sources/status` regularly
2. **Rate limits**: Respect API rate limits (configured per source)
3. **OpenAI costs**: Processing uses GPT-4-turbo-preview (monitor usage)
4. **Database cleanup**: Periodically archive old projects (>90 days)
5. **Compliance**: Never store personal emails, only public company contacts

## 🐛 Troubleshooting

### No projects appearing?

1. Check `HIRING_INTEL_ENABLED=true` in .env
2. Verify `OPENAI_API_KEY` is set
3. Check backend logs for ingestion errors
4. Query raw tables: `SELECT COUNT(*) FROM raw_projects WHERE processed = FALSE;`

### AI processing not running?

1. Check OpenAI API key is valid
2. Look for pipeline errors in server logs
3. Manually trigger: Call `aiProcessingPipeline.runFullPipeline()`

### Rate limiting issues?

1. Increase `fetch_interval_minutes` for the source
2. Add API keys (GitHub, SAM.gov) to increase limits
3. Check `rate_limit` field in data_sources table

## 🚀 Future Enhancements

- [ ] Enterprise RFP dedicated module with proposal templates
- [ ] Slack/Email notifications for hot leads
- [ ] Browser extension for tracking opportunities
- [ ] AI-powered proposal generation
- [ ] Client relationship tracking
- [ ] Stripe integration for paid tiers
- [ ] More data sources (LinkedIn, Twitter, Reddit)
- [ ] Custom webhooks for new hot leads

## 📝 License

Part of the Global Economic Intelligence (GEI) platform.

---

**Built with:** Node.js, TypeScript, PostgreSQL, OpenAI GPT-4, React, Tailwind CSS
