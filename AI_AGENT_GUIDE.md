# 🤖 AI Data Generator Agent - Setup Guide

## Overview

Your GEI app now has an **intelligent AI agent** that automatically discovers real businesses from multiple sources and organizes them by location!

## Features

### 🌍 Multi-Source Data Collection
- **OpenStreetMap** (Overpass API) - Free, no API key needed
- **Google Places API** - Requires API key (optional)
- **AI-Powered Validation** - OpenAI validates business legitimacy

### 🧠 AI Intelligence
- **OpenAI GPT-4** - Enriches business data, validates authenticity
- **Location Analysis** - Automatically determines city/country/continent
- **Smart Categorization** - AI classifies businesses by industry
- **Quality Filtering** - Removes duplicates and invalid entries

### ⚙️ Automation
- **Auto-generation** - Runs on schedule (configurable)
- **Manual Triggers** - Generate data for specific cities on-demand
- **Progress Tracking** - Real-time logs and status updates
- **Database Storage** - All data saved to PostgreSQL (not RAM!)

## Setup Instructions

### Step 1: Get API Keys (Optional but Recommended)

#### OpenAI API Key (Highly Recommended)
1. Go to: https://platform.openai.com/api-keys
2. Create account and add payment method
3. Create new API key
4. Copy the key (starts with `sk-`)

**Benefits:**
- AI-powered business validation
- Smart location analysis
- Intelligent categorization
- Better data quality

#### Google Maps API Key (Optional)
1. Go to: https://console.cloud.google.com/
2. Create new project or select existing
3. Enable "Places API" and "Geocoding API"
4. Create credentials → API Key
5. Copy the key

**Benefits:**
- More business data from Google Places
- Higher quality location data
- Better coverage in some regions

### Step 2: Configure Environment

Edit `server/.env`:

```env
# AI Agent Configuration
OPENAI_API_KEY=sk-your-openai-key-here
GOOGLE_MAPS_API_KEY=your-google-maps-key-here

# Data Generation Settings
AUTO_GENERATE_ENABLED=true          # Set to 'true' to enable automatic generation
GENERATION_INTERVAL_MINUTES=60      # Run every 60 minutes
BATCH_SIZE=50                       # Number of businesses per batch

# PostgreSQL Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/gei_database

# Server Configuration  
PORT=5000
NODE_ENV=development
```

### Step 3: Restart Server

```powershell
cd server
npm run dev
```

You should see:
```
🤖 AI Data Generator Status:
   OpenAI: ✓ Enabled
   Google Maps: ✓ Enabled
   Auto-Generate: ✓ Enabled
```

## Usage

### View Agent Activity

The **AI Agent Monitor** is now visible on your dashboard (top of the page).

### Manual Generation

1. Enter city name (e.g., "London")
2. Enter country name (e.g., "United Kingdom")
3. Click "Generate"
4. Watch real-time progress and logs

### Automatic Generation

When `AUTO_GENERATE_ENABLED=true`:
- Agent automatically scans random cities every hour (configurable)
- Discovers businesses from OpenStreetMap and Google
- Validates and enriches data with AI
- Saves to PostgreSQL database

### Monitor Jobs

- **Running Jobs** - See active data generation
- **Total Businesses** - Count of discovered businesses
- **Recent Jobs** - View history of agent activity
- **Activity Logs** - Detailed step-by-step logs

## How It Works

### Phase 1: Location Analysis (AI)
```
🔍 Analyzing: London, United Kingdom
✓ Location: London, United Kingdom, Europe (95% confidence)
```

### Phase 2: Data Collection
```
🔍 Fetching from OpenStreetMap...
✓ Found 237 businesses from OpenStreetMap

🔍 Fetching from Google Places...
✓ Found 143 businesses from Google Places

📊 Total unique businesses found: 352
```

### Phase 3: AI Enrichment (if OpenAI enabled)
```
🧠 AI enrichment starting...
  ✓ [1/50] Starbucks Coffee - Hospitality (92% confidence)
  ✓ [2/50] HSBC Bank - Finance (88% confidence)
  ✗ [3/50] Test Business - Rejected: Appears fake (45% confidence)
  ...
✅ AI processing complete: 47 validated businesses
```

### Phase 4: Database Storage
```
🔍 Saving to Database...
✓ Data saved to PostgreSQL database
✅ Complete! Saved 47 businesses
```

## Data Quality

### Without AI (OpenAI)
- ✓ Real businesses from OpenStreetMap
- ✓ Basic categorization
- ⚠️ No validation (may include closed/fake businesses)
- ⚠️ Automatic location detection

### With AI (OpenAI Enabled)
- ✓ Real businesses from multiple sources
- ✓ AI-validated authenticity
- ✓ Smart categorization (Retail, Tech, Healthcare, etc.)
- ✓ Intelligent location analysis
- ✓ Duplicate removal
- ✓ Quality filtering (60%+ confidence required)

## Cost Considerations

### OpenStreetMap
- **Cost**: FREE
- **Rate Limit**: Reasonable use
- **Coverage**: Global, excellent in Europe/North America

### Google Places API
- **Cost**: $32 per 1,000 requests (first $200/month free)
- **Rate Limit**: Generous
- **Coverage**: Excellent global coverage

### OpenAI API
- **Cost**: ~$0.01-0.02 per city scan (GPT-4o-mini)
- **Rate Limit**: Depends on tier
- **Value**: High - significantly improves data quality

**Estimated Cost for 100 Cities:**
- OpenStreetMap: $0 (FREE)
- Google Places (optional): ~$3-5
- OpenAI: ~$1-2
- **Total: ~$1-7** (mostly optional)

## Troubleshooting

### "OpenAI: ✗ Disabled"
- Add your OpenAI API key to `.env`
- Restart server
- Agent will still work (without AI features)

### "Failed to fetch from OpenStreetMap"
- Check internet connection
- OpenStreetMap may be temporarily down
- Wait and try again

### "Google Maps: ✗ Disabled"
- Optional - agent works without it
- Add Google Maps API key for more data sources

### No businesses found
- Try major cities first (London, New York, Tokyo)
- Some remote areas have limited OpenStreetMap data
- Check logs for specific errors

## Example Cities to Try

**Best Coverage:**
- London, United Kingdom
- New York, United States
- Paris, France
- Tokyo, Japan
- Singapore, Singapore
- Berlin, Germany
- Dubai, United Arab Emirates
- Sydney, Australia

**Good Coverage:**
- Toronto, Canada
- Mumbai, India
- Seoul, South Korea
- Amsterdam, Netherlands

## Performance

- **Speed**: 20-60 seconds per city
- **RAM Usage**: Minimal (data stored in PostgreSQL)
- **Database**: Efficient storage with indexing
- **Scalability**: Can handle thousands of cities

## Next Steps

1. **Add API Keys** (optional but recommended)
2. **Enable Auto-Generation** (`AUTO_GENERATE_ENABLED=true`)
3. **Try Manual Generation** for your favorite cities
4. **Monitor Progress** in the Agent Monitor panel
5. **View Discovered Businesses** in your dashboard

Your AI agent is now ready to discover businesses automatically! 🚀
