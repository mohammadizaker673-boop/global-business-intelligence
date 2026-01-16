# 🤖 AI Data Generator Agent - Quick Test

## Test the Agent (Without API Keys)

The agent works **even without API keys** - it will fetch real businesses from OpenStreetMap!

### Quick Test:

1. **Open your app**: http://localhost:3000

2. **Look for the AI Agent Monitor** panel at the top of the page

3. **Click "Generate"** and try:
   - City: `London`
   - Country: `United Kingdom`

4. **Watch it work!** You'll see:
   - Real-time progress (0% → 100%)
   - Activity logs showing what it's doing
   - Businesses discovered from OpenStreetMap

### What Happens Without API Keys:

✅ **Still Works!**
- Fetches real businesses from OpenStreetMap (FREE)
- Discovers shops, restaurants, offices, etc.
- Saves to PostgreSQL database
- Shows progress and logs

⚠️ **Without AI (OpenAI):**
- No validation (may include closed businesses)
- Basic categorization
- No enrichment

### To Enable Full AI Power:

1. Get OpenAI API key: https://platform.openai.com/api-keys
2. Add to `server/.env`:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```
3. Restart server: `cd server; npm run dev`

**Benefits with AI:**
- 🧠 AI validates each business (removes fake/closed)
- 📊 Smart categorization (Retail, Tech, Healthcare, etc.)
- 🎯 Better confidence scores
- 🌍 Intelligent location analysis

## Example Output

### Without AI:
```
🔍 Fetching from OpenStreetMap: London, United Kingdom
✓ Found 237 businesses from OpenStreetMap
✓ Data saved to PostgreSQL database
✅ Complete! Saved 237 businesses
```

### With AI:
```
🔍 Phase 1: Location Analysis
✓ Location: London, United Kingdom, Europe (95% confidence)

🔍 Phase 2: Data Collection from Multiple Sources
🔍 Fetching from OpenStreetMap: London, United Kingdom
✓ Found 237 businesses from OpenStreetMap
📊 Total unique businesses found: 237

🧠 AI enrichment starting...
  ✓ [1/50] Starbucks Coffee - Hospitality (92% confidence)
  ✓ [2/50] Tesco Express - Retail (88% confidence)
  ✓ [3/50] Barclays Bank - Finance (95% confidence)
  ...
✅ AI processing complete: 47 validated businesses

🔍 Phase 3: Saving to Database
✓ Data saved to PostgreSQL database
✅ Complete! Saved 47 businesses to database
```

## Try These Cities

**Great for Testing (lots of OpenStreetMap data):**
- London, United Kingdom
- Berlin, Germany
- Paris, France
- Amsterdam, Netherlands

**Works without API keys!** 🎉
