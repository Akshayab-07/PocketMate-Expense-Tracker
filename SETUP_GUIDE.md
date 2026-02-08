# PocketMate - Setup & Running Guide

## Project Structure

```
PocketMate Expense Tracker/
├── src/                          # Frontend (React)
│   ├── app/
│   │   ├── components/           # React components
│   │   ├── utils/
│   │   │   ├── authStorage.ts    # localStorage auth
│   │   │   └── api.ts            # Backend API calls
│   │   └── App.tsx               # Main app
│   └── styles/
├── backend/                       # Backend (Express)
│   ├── server.js                 # Express server
│   ├── package.json
│   ├── data/                     # JSON storage
│   └── README.md
├── package.json                  # Frontend dependencies
└── vite.config.ts
```

## Quick Start

### Option 1: Frontend Only (localStorage)

Use the app with localStorage persistence (no backend needed):

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open http://localhost:5173

**Data Storage**: Browser localStorage

---

### Option 2: Frontend + Backend (Recommended)

Use the app with a backend server for data persistence:

#### Terminal 1 - Start Backend:
```bash
cd backend
npm install
npm run dev
```

Backend runs on: `http://localhost:5000`

#### Terminal 2 - Start Frontend:
```bash
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

**Data Storage**: JSON files in `backend/data/`

---

## Features

### ✅ Frontend (React + Vite)
- User authentication (login/signup)
- Add/delete expenses
- Set monthly budget
- Track spending streaks (daily login)
- Financial health score
- Monthly summary with charts
- Fully responsive UI

### ✅ Backend (Express.js)
- User registration & login
- Expense CRUD operations
- Budget management
- Streak tracking with daily login bonus
- Dynamic health score calculation
- JSON file-based storage

### ✅ Authentication
- Frontend: localStorage fallback
- Backend: JSON file storage with user registration
- Password hashing (simple hash, use bcrypt in production)

## Demo Account

**Email**: `demo@example.com`  
**Password**: `demo123`

(Created automatically on first login)

## Health Score Calculation

The health score (0-100) is calculated based on:

1. **Budget Usage** (40 pts)
   - 0-40%: Outstanding (no deduction)
   - 40-60%: Excellent (-3 pts)
   - 60-75%: Great (-8 pts)
   - 75-90%: Warning (-15 pts)
   - 90-100%: Critical (-20 pts)
   - 100-120%: Over budget (-35 pts)
   - 120%+: Severe (-40 pts)

2. **Spending Frequency** (30 pts)
   - Days with spending in current month
   - Fewer days = higher score

3. **Transaction Patterns** (20 pts)
   - Detects large outlier expenses
   - Penalizes unusual spending

4. **Savings Rate** (10 pts bonus)
   - Rewards keeping money unspent
   - 30%+ remaining: +3 pts
   - 50%+ remaining: +5 pts

## Default Score

- **No budget set**: 75/100 (encourages setting budget)
- **With budget & expenses**: Dynamic calculation based on spending

## Troubleshooting

### "Health score is 50" issue
**Fix**: Changed to 75/100 for new accounts to be more encouraging
- Old behavior: Defaulted to 50 when no budget was set
- New behavior: Starts at 75, updates as user spends

### Backend won't start
```bash
cd backend
npm install
npm run dev
```

### Frontend can't reach backend
- Check if backend is running on port 5000
- Check CORS is enabled (it is in server.js)
- Check API_URL in `src/app/utils/api.ts` is set to `http://localhost:5000/api`

### Data not persisting
- **With backend**: Check `backend/data/` folder exists
- **Without backend**: Check localStorage is enabled in browser

## Next Steps

1. Test the app locally with both frontend and backend
2. Try the demo account
3. Add expenses and watch health score update
4. Set a budget and see streaks increase
5. For production: Migrate to PostgreSQL/MongoDB

## License

MIT
