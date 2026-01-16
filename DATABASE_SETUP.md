# 🚀 Quick Start - PostgreSQL Database Integration

Your app now uses **PostgreSQL database** instead of RAM! All data is stored on disk (can be configured to use D: drive).

## 📋 Prerequisites

1. **PostgreSQL installed** - Download from: https://www.postgresql.org/download/windows/
2. **Node.js installed** - Already have this ✓

## ⚡ Quick Setup (5 minutes)

### Step 1: Install and Configure PostgreSQL

**Option A: Fresh Installation (Recommended)**
- During PostgreSQL installation, set data directory to `D:\PostgreSQL\data`
- Set password for postgres user
- Port: 5432

**Option B: Already Installed**
```powershell
# Create database
psql -U postgres
CREATE DATABASE gei_database;
\q
```

For detailed D: drive setup, see: [server/POSTGRESQL_SETUP.md](server/POSTGRESQL_SETUP.md)

### Step 2: Configure Backend

```powershell
cd server
copy .env.example .env
notepad .env
```

Update `.env` with your PostgreSQL password:
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/gei_database
PORT=5000
```

### Step 3: Install Backend Dependencies

```powershell
npm install
```

### Step 4: Start Backend Server

```powershell
npm run dev
```

You should see:
```
✓ Connected to PostgreSQL database
✓ Database schema initialized
🚀 GEI Server running on port 5000
```

### Step 5: Start Frontend (in new terminal)

```powershell
cd ..
npm run dev
```

## ✅ What Changed?

### Before (Using RAM - Slow Computer)
- ❌ All data stored in browser memory
- ❌ Lost on page refresh
- ❌ Slowed down your computer
- ❌ Limited by RAM size

### After (Using PostgreSQL - Fast!)
- ✅ All data stored in PostgreSQL database (on D: drive if configured)
- ✅ Persistent - survives restarts
- ✅ Minimal RAM usage
- ✅ Can store millions of records
- ✅ Pagination for large datasets (50 at a time)
- ✅ Indexed for fast queries

## 🗄️ Database Storage

All your data is stored in:
- **Businesses** - Every scanned business with full details
- **Snapshots** - Historical scans of cities
- **Alerts** - Your alert configurations
- **Notifications** - Alert notifications
- **Intelligence Reports** - AI-generated insights (cached)

## 🔧 Architecture

```
Frontend (React)          Backend (Express)         Database (PostgreSQL)
    |                           |                           |
    |-- API Calls ------------>|                           |
    |                           |-- SQL Queries ---------->|
    |                           |                           |
    |<-- JSON Response ---------|<-- Data ----------------|
```

**Benefits:**
- Frontend only loads what's needed (pagination)
- Backend handles heavy processing
- Database stores everything on disk (not RAM!)

## 📊 API Endpoints

Backend server provides these APIs:

- `GET /api/snapshots/:cityId` - Get city history
- `POST /api/snapshots` - Save new scan
- `GET /api/snapshots/:id/businesses?page=1&limit=50` - Get businesses (paginated)
- `GET /api/alerts` - Get alert configs
- `POST /api/alerts` - Create alert
- `DELETE /api/alerts/:id` - Delete alert
- `GET /api/notifications` - Get notifications
- `POST /api/intelligence` - Save AI reports

## 🐛 Troubleshooting

### "Failed to fetch" errors
- Make sure backend server is running (`cd server && npm run dev`)
- Check backend is on port 5000: http://localhost:5000/health

### "Connection refused" to PostgreSQL
- Verify PostgreSQL is running: `net start postgresql-x64-15`
- Check DATABASE_URL in `.env` file
- Verify database exists: `psql -U postgres -l`

### High RAM usage still
- Backend server should use < 200MB RAM
- Frontend should use minimal RAM (only visible data)
- Check PostgreSQL is storing to D: drive (see POSTGRESQL_SETUP.md)

## 📈 Performance Tips

1. **Pagination is automatic** - Only 50 businesses loaded at a time
2. **Caching enabled** - AI reports cached in database
3. **Indexes created** - Fast queries on category, status, dates
4. **Connection pooling** - Efficient database connections

## 🎯 Next Steps

Your app is now using PostgreSQL! Features:
- ✅ Persistent storage (D: drive if configured)
- ✅ Low RAM usage
- ✅ Fast performance with indexing
- ✅ Scalable to millions of records
- ✅ Automatic pagination
- ✅ Historical data tracking

Enjoy your faster, database-powered GEI app! 🚀
