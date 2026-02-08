
  # PocketMate Expense Tracker

Smart expense tracking for students with AI-powered financial insights.

## 🚀 Quick Start

### Frontend Only (No Backend)
```bash
npm install
npm run dev
```
Open http://localhost:5173

### Frontend + Backend (Recommended)
```bash
# Terminal 1 - Backend
cd backend && npm install && npm run dev

# Terminal 2 - Frontend
npm install && npm run dev
```
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

**See [QUICK_START.md](QUICK_START.md) for detailed instructions**

---

## ✨ Features

### 💰 Expense Tracking
- Add/delete expenses with categories
- Track spending history
- Monthly expense summary with charts

### 📊 Financial Health Score
- Starts at 75/100 for new users (encouraging!)
- Updates dynamically as you spend
- Analyzes 4 factors:
  - Budget usage percentage
  - Spending frequency
  - Transaction patterns
  - Savings rate

### 🔥 Savings Streaks
- Increments by 1 each day you log in
- Tracks best streak ever
- Motivational milestones

### 💳 Budget Planning
- Set monthly budget
- Visual budget vs. spending
- Real-time budget status

### 🔐 User Authentication
- Secure login/signup
- Per-user data isolation
- Demo account included

---

## 📁 Project Structure

```
PocketMate Expense Tracker/
├── src/
│   ├── app/
│   │   ├── components/          # React components
│   │   ├── utils/
│   │   │   ├── authStorage.ts   # Auth (localStorage)
│   │   │   └── api.ts           # Backend API
│   │   └── App.tsx
│   └── styles/
├── backend/
│   ├── server.js                # Express.js server
│   ├── package.json
│   ├── data/                    # JSON storage
│   └── README.md
├── package.json
├── SETUP_GUIDE.md               # Full setup instructions
├── QUICK_START.md               # Quick start guide
└── BACKEND_EXPLANATION.md       # Backend details
```

---

## 🎯 How It Works

### Health Score Calculation

| Budget Usage | Score | Status |
|---|---|---|
| 0-40% | 97+ | Outstanding! 🎯 |
| 40-60% | 92-97 | Excellent 🌟 |
| 60-75% | 85-92 | Great 👍 |
| 75-90% | 70-85 | Good ⚡ |
| 90-100% | 50-70 | Fair 📊 |
| 100%+ | 0-50 | Needs Improvement ❌ |

**Bonus Points**:
- 30%+ remaining: +3 pts 💪
- 50%+ remaining: +5 pts 🎉

### Daily Streak Logic
- Increments by 1 each day on first login
- Tracks best streak ever
- Resets if you skip a day

---

## 🔧 Tech Stack

### Frontend
- React 18.3.1
- TypeScript
- Tailwind CSS
- Radix UI Components
- Vite
- Lucide Icons

### Backend
- Node.js + Express.js
- JSON file storage
- CORS enabled
- Password hashing

---

## 📚 Documentation

- [QUICK_START.md](QUICK_START.md) - Get running in 2 minutes
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Full setup & troubleshooting
- [BACKEND_EXPLANATION.md](BACKEND_EXPLANATION.md) - Backend architecture
- [backend/README.md](backend/README.md) - API documentation

---

## 🎮 Demo Account

```
Email: demo@example.com
Password: demo123
```

(Created automatically on first load)

---

## 🌟 Key Improvements

### ✅ Health Score (Fixed)
- Old: 50/100 for new accounts (discouraging)
- New: 75/100 for new accounts (encouraging!)
- Updates dynamically as user spends

### ✅ Backend Added
- Express.js server for data persistence
- JSON file storage (no database setup needed)
- Easy to migrate to PostgreSQL later

### ✅ Authentication
- Login/Signup pages
- Per-user data isolation
- Session management

### ✅ Streak System
- Daily login tracking
- Automatic increment
- Best streak tracking

---

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Then deploy `dist/` folder to Vercel, Netlify, or any static host.

For backend: Deploy `backend/server.js` to Heroku, AWS, or DigitalOcean.

---

## 🔄 Original Project

Built from Figma design: [PocketMate Expense Tracker](https://www.figma.com/design/PJmFa77LJ5VNFqwCkua2sE/PocketMate-Expense-Tracker)

---

## 📝 License

MIT

---

## 💡 Future Enhancements

- [ ] PostgreSQL database
- [ ] Email notifications
- [ ] Expense categories with icons
- [ ] Receipt OCR scanning
- [ ] Bill reminders
- [ ] Family sharing
- [ ] Mobile app
- [ ] Export to CSV/PDF

---

**Happy tracking! 💰**

  