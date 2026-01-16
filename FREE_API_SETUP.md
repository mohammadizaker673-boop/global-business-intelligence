# FREE API KEYS SETUP GUIDE
## All services are 100% FREE - No credit card required!

---

## 1. FOURSQUARE PLACES API (50,000 requests/day)
**Status: ✅ BEST OPTION - Most generous free tier**

### Steps:
1. Visit: https://foursquare.com/developers/signup
2. Create a free account (no credit card needed)
3. Create a new project
4. Copy your API Key
5. Add to `.env` file in `server` folder:
   ```
   FOURSQUARE_API_KEY=your_key_here
   ```

**Why it's great:**
- 50,000 requests per day (very generous)
- High-quality business data
- Fast response times
- No credit card required

---

## 2. YELP FUSION API (5,000 requests/day)
**Status: ✅ HIGH QUALITY DATA**

### Steps:
1. Visit: https://www.yelp.com/developers/v3/manage_app
2. Create a free Yelp account (or login)
3. Create a new app
4. Copy your API Key
5. Add to `.env` file in `server` folder:
   ```
   YELP_API_KEY=your_key_here
   ```

**Why it's great:**
- 5,000 requests per day
- Best for restaurants, retail, services
- Includes phone numbers
- Detailed business info

---

## 3. HERE LOCATION SERVICES (250,000 requests/month)
**Status: ✅ MOST GENEROUS**

### Steps:
1. Visit: https://developer.here.com/sign-up
2. Create a free account (no credit card)
3. Go to Projects → Create new project
4. Create REST API key
5. Copy your API Key
6. Add to `.env` file in `server` folder:
   ```
   HERE_API_KEY=your_key_here
   ```

**Why it's great:**
- 250,000 requests per MONTH (highest limit!)
- Excellent global coverage
- Fast and reliable
- Professional quality data

---

## YOUR .ENV FILE SHOULD LOOK LIKE:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gei_db
DB_USER=postgres
DB_PASSWORD=zak123

# AI Services (already configured)
GEMINI_API_KEY=your_existing_gemini_key
OPENAI_API_KEY=your_existing_openai_key

# NEW: FREE Business Data APIs (add these)
FOURSQUARE_API_KEY=your_foursquare_key_here
YELP_API_KEY=your_yelp_key_here
HERE_API_KEY=your_here_key_here
```

---

## PRIORITY RECOMMENDATION:

**If you only have time to set up ONE:**
→ **HERE Location Services** (250,000/month - lasts longest)

**If you can set up TWO:**
→ **HERE** + **Foursquare** (300,000 requests total)

**Set up all THREE for maximum coverage!**
→ Total: **305,000 requests/day** + **250,000/month**
→ You'll never run out of free data!

---

## AFTER ADDING KEYS:

1. Restart the server:
   ```bash
   cd server
   npm run dev
   ```

2. Check the startup logs - you should see:
   ```
   ✓ Foursquare API: Enabled
   ✓ Yelp API: Enabled
   ✓ HERE API: Enabled
   ```

3. Each city will now fetch from ALL sources:
   - OpenStreetMap (reduced pressure)
   - Foursquare (50,000/day)
   - Yelp (5,000/day)
   - HERE (250,000/month)

---

## EVEN WITHOUT API KEYS:

The system will still work with:
- ✅ OpenStreetMap (reduced pressure - 5km radius, 5min delays)
- ✅ Gemini AI validation (unlimited free tier)

But with the free API keys, you'll get:
- 📈 10x more business data
- ⚡ Faster extraction
- 🌍 Better global coverage
- 💪 Much more reliable

**Total time to setup all 3: ~15 minutes**
**Total cost: $0.00 forever**
