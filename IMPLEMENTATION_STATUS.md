# Demand Generation Discovery Platform
## System Implementation Status

### ✅ COMPLETED COMPONENTS

#### 1. Database Schema (003_demand_generation.sql)
- **raw_signals** - Incoming signals from Product Hunt, tech news, etc.
- **target_companies** - Company enrichment data
- **demand_opportunities** - AI-processed opportunities
- **opportunity_scores** - 0-100 scores with tier classification
- **Data sources** - Pre-configured for Product Hunt, TechCrunch, Crunchbase News, VentureBeat

#### 2. Data Ingestion Services
- **productHuntIngestor.ts** - Fetches product launches via API (60 req/hour limit)
- **techNewsIngestor.ts** - RSS feeds from TechCrunch, Crunchbase News, VentureBeat
  - Auto-detects signal types (funding, acquisition, expansion, product launch)
  - Filters articles < 7 days old
  - FREE, no rate limits

#### 3. AI Agents (Groq Llama 3.3 70B)
- **demandDetectionAgent.ts** - Validates if signal indicates buying intent
- **demandClassificationAgent.ts** - Extracts company info, tech stack, pain points, deal size
- **buyingSignalsAgent.ts** - Detects specific signals (launching_product, raised_funding, etc.)
- **opportunityScoringAgent.ts** - Scores 0-100 with new formula:
  - Purchase Readiness (35%)
  - Budget Authority (25%)
  - Timing (20%)
  - ICP Fit (15%)
  - Contact Quality (5%)

### 🔨 TO BE COMPLETED

#### 4. Processing Pipeline
Create `server/src/services/demandProcessingPipeline.ts`:
```typescript
// Processes raw_signals through all AI agents
// 1. DemandDetectionAgent (filter false positives)
// 2. DemandClassificationAgent (extract structured data)
// 3. BuyingSignalsAgent (identify urgency)
// 4. OpportunityScoringAgent (calculate 0-100 score)
// 5. Save to demand_opportunities + opportunity_scores tables
```

#### 5. Ingestion Scheduler
Create `server/src/services/demandIngestionScheduler.ts`:
```typescript
// Schedule data ingestion
// - Product Hunt: every 2 hours
// - Tech News RSS: every 4 hours
// Process unprocessed signals every 5 minutes
```

#### 6. API Routes
Create `server/src/routes/opportunities.ts`:
```typescript
// GET /api/opportunities - List all opportunities with filters
// GET /api/opportunities/:id - Get single opportunity details
// GET /api/opportunities/stats - Dashboard statistics
// POST /api/opportunities/:id/engage - Mark as contacted/viewed
```

Filters:
- `signalType` (product_launch, funding_round, expansion, etc.)
- `companyStage` (startup, growth, enterprise, etc.)
- `scoreTier` (ready_to_buy, qualified, watching)
- `industry` (SaaS, Fintech, E-commerce, etc.)
- `decisionTimeline` (immediate, short_term, medium_term, long_term)

#### 7. Frontend Components
Create `components/OpportunitiesBoard.tsx`:
```typescript
// Dashboard with:
// - Stats cards: Total Opportunities, Ready to Buy (75-100), Qualified (50-74), Watching (0-49)
// - Filters: Signal Type, Company Stage, Score Tier, Industry, Timeline
// - Opportunity cards showing:
//   - Company name, industry, stage
//   - Signal type badge (product_launch, funding, etc.)
//   - Buying signals list
//   - Estimated deal size
//   - Technologies used
//   - Score tier badge (color-coded)
//   - Link to original source
```

#### 8. Navigation Update
Update `components/Navigation.tsx` and `App.tsx`:
```typescript
// Replace "Hiring Intel" with "Demand Opportunities"
// Route: /opportunities → <OpportunitiesBoard />
// Remove old /projects route
```

#### 9. Cleanup
- Delete `server/src/routes/projects.ts`
- Delete `server/src/services/ingestion/hackerNewsIngestor.ts` (and other hiring ingestors)
- Delete `components/ProjectsBoard.tsx`
- Delete old AI agents (hiringDetectionAgent.ts, projectClassificationAgent.ts, intentDetectionAgent.ts)

### 🚀 QUICKSTART (After Completing Above)

#### 1. Run Migration
```bash
cd server
psql -U postgres -d gei_database -f src/db/migrations/003_demand_generation.sql
```

#### 2. Add API Keys (Optional)
```env
# server/.env
PRODUCTHUNT_API_KEY=your_key_here  # Optional - get from https://api.producthunt.com/v2/oauth/applications
# RSS feeds work without any keys!
```

#### 3. Start Backend
```bash
cd server
npm run dev
```

Backend will:
- Start ingestion scheduler (Product Hunt every 2 hours, RSS every 4 hours)
- Process signals through AI pipeline every 5 minutes
- Expose API at http://localhost:5000/api/opportunities

#### 4. Start Frontend
```bash
npm run dev
```

Navigate to http://localhost:3000/opportunities

### 📊 EXPECTED DATA FLOW

```
┌─────────────────────────────────────────────┐
│ DATA SOURCES (Ingestion Every 2-4 hours)   │
├─────────────────────────────────────────────┤
│ Product Hunt API → product launches         │
│ TechCrunch RSS → funding, acquisitions      │
│ Crunchbase RSS → funding rounds             │
│ VentureBeat RSS → tech news, partnerships   │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│ raw_signals table                           │
│ - Deduplicated by source_url               │
│ - signal_type pre-classified               │
│ - processed = FALSE                         │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│ AI PROCESSING PIPELINE (Every 5 min)       │
├─────────────────────────────────────────────┤
│ 1. DemandDetectionAgent                     │
│    → isDemandSignal? confidence?            │
│                                             │
│ 2. DemandClassificationAgent                │
│    → Extract company, industry, tech stack  │
│                                             │
│ 3. BuyingSignalsAgent                       │
│    → Identify urgency signals               │
│                                             │
│ 4. OpportunityScoringAgent                  │
│    → Calculate 0-100 score, assign tier     │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│ demand_opportunities + opportunity_scores   │
│ - Structured opportunity data               │
│ - Score breakdown with reasoning            │
│ - Ready for frontend display                │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│ API: GET /api/opportunities                 │
│ - Paginated results (20 per page)          │
│ - Filters by tier, signal, industry        │
│ - Sorted by score DESC                      │
└──────────────┬──────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────┐
│ FRONTEND: OpportunitiesBoard.tsx            │
│ - Stats: 0 Total, 0 Ready, 0 Qualified     │
│ - Cards: Company + Score + Signals         │
│ - Auto-refresh every 30 seconds            │
└─────────────────────────────────────────────┘
```

### 🎯 SCORING EXAMPLES

**Example 1: High Score (Ready to Buy - 85/100)**
```
Company: Acme SaaS
Signal: Product Launch + Funding Round
Buying Signals: [launching_product, raised_funding, expanding_team]

Scores:
- Purchase Readiness: 95 (launching product + funded)
- Budget Authority: 85 (raised $5M Series A)
- Timing: 90 (immediate timeline)
- ICP Fit: 80 (SaaS, growth stage, modern tech stack)
- Contact Quality: 60 (email + LinkedIn found)

Total: 85 → Tier: READY TO BUY (GREEN)
```

**Example 2: Medium Score (Qualified - 62/100)**
```
Company: LocalBiz Co
Signal: Market Expansion
Buying Signals: [entering_market]

Scores:
- Purchase Readiness: 65 (expansion signal)
- Budget Authority: 55 (established company, no funding)
- Timing: 60 (medium-term timeline)
- ICP Fit: 70 (good fit for services)
- Contact Quality: 50 (contact page found)

Total: 62 → Tier: QUALIFIED (ORANGE)
```

**Example 3: Low Score (Watching - 38/100)**
```
Company: TechBlog Inc
Signal: Partnership Announcement
Buying Signals: [partnership]

Scores:
- Purchase Readiness: 40 (weak signal)
- Budget Authority: 35 (unknown)
- Timing: 30 (long-term/unclear)
- ICP Fit: 50 (B2C media, not ideal)
- Contact Quality: 40 (LinkedIn only)

Total: 38 → Tier: WATCHING (GRAY)
```

### 🔑 KEY DIFFERENCES FROM HIRING INTEL

| Aspect | OLD (Hiring Intel) | NEW (Demand Gen) |
|--------|-------------------|-------------------|
| **Goal** | Find freelance work | Identify sales leads |
| **Sources** | Job boards, HN hiring | Product Hunt, tech news |
| **Signals** | Job postings | Product launches, funding |
| **Scoring** | Freelancer suitability | Purchase readiness |
| **Output** | Project opportunities | B2B sales leads |
| **User** | Freelancers/agencies | Demand gen agencies |

### 📝 NOTES

- **FREE Data Sources**: RSS feeds are completely free, Product Hunt has 60 req/hour free tier
- **AI Costs**: Groq is FREE with high rate limits (Llama 3.3 70B)
- **Rate Limits**: Product Hunt 60/hour, Groq 30 req/min, RSS unlimited
- **Data Quality**: Initial dataset will take 24-48 hours to populate (30-50 opportunities/day expected)
- **Enrichment**: Company enrichment (employee count, funding) can be added later via paid APIs (Clearbit, Apollo)

### ✅ MIGRATION COMPLETE

Database schema is ready. All AI agents are implemented. Data ingestors are ready.

**Next Steps:**
1. Create processing pipeline to connect all agents
2. Create API routes for frontend
3. Build OpportunitiesBoard UI component
4. Update navigation and routing
5. Run migration and test end-to-end

**Estimated Time to Complete:** 2-3 hours for remaining components + testing
