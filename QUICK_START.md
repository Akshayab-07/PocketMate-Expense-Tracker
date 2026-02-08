# Quick Start: Running Backend & Frontend

## Prerequisites
- Node.js 16+ installed
- Two terminal windows

---

## Step 1: Start the Backend

**Terminal 1:**

```bash
cd backend
npm install
npm run dev
```

You should see:
```
✅ PocketMate Backend running on http://localhost:5000
📁 Data stored in: C:\...\backend\data
```

---

## Step 2: Start the Frontend (in new terminal)

**Terminal 2:**

```bash
npm install
npm run dev
```

You should see:
```
  ➜  Local:   http://localhost:5173/
```

---

## Step 3: Test the App

1. Open http://localhost:5173 in your browser
2. You'll see the login page
3. Click "Sign up" to create an account OR use demo:
   - Email: `demo@example.com`
   - Password: `demo123`

---

## What's Happening

### Frontend (Port 5173)
- React UI for expense tracking
- Shows login/signup pages
- Displays expenses, budget, health score, streaks

### Backend (Port 5000)
- Express.js server
- Stores data in `backend/data/` folder
- Provides API endpoints
- Calculates health scores

---

## Data Flow

```
User adds expense
        ↓
Frontend sends POST /api/expenses
        ↓
Backend validates & stores in JSON
        ↓
Frontend fetches GET /api/health-score
        ↓
Backend calculates new score
        ↓
Frontend displays updated score
```

---

## File Structure After Running

```
backend/
├── data/
│   ├── users.json          ← User accounts
│   ├── expenses.json       ← All expenses by userId
│   ├── budgets.json        ← User budgets
│   └── streaks.json        ← Streak data
├── node_modules/           ← Dependencies
├── server.js
├── package.json
└── README.md
```

---

## Health Score Updates

**New Account**: Starts at 75/100 (Good) ✅

**After Setting Budget**:
- 0-40% spent: 97+/100 (Outstanding!)
- 40-60% spent: 92-97/100 (Excellent)
- 60-75% spent: 85-92/100 (Great)
- 75-90% spent: 70-85/100 (Good)
- 90-100% spent: 50-70/100 (Fair)
- Over 100% spent: 0-50/100 (Needs improvement)

**Streaks**: Increment by 1 each day you log in ✨

---

## Troubleshooting

### Backend won't start
```bash
cd backend
rm -r node_modules
npm install
npm run dev
```

### Frontend can't connect to backend
- Check backend is running on port 5000
- Check no firewall blocking localhost:5000
- Check browser console for error messages

### Data not showing
- Backend data is in `backend/data/` folder
- Frontend data is in browser localStorage
- Check one of these based on which mode you're using

### Want to reset all data?
```bash
rm -r backend/data
npm run dev
```

---

## Next: Try These Features

1. ✅ Sign up with new account
2. ✅ Add expenses
3. ✅ Set a monthly budget
4. ✅ Watch health score update
5. ✅ Log out and log in tomorrow (streak increases by 1)
6. ✅ Try the demo account

---

## Production Deployment

When ready for production:

### Backend
```bash
# Use PostgreSQL instead of JSON
# Add environment variables
# Deploy to Heroku/AWS/DigitalOcean
npm start
```

### Frontend
```bash
npm run build
# Deploy to Vercel/Netlify
```

---

Happy tracking! 💰
