# PocketMate Backend

A simple, minimal Express.js backend for PocketMate expense tracker.

## Features

- ✅ User authentication (register/login)
- ✅ Expense management (CRUD operations)
- ✅ Budget management
- ✅ Streak tracking (daily login streaks)
- ✅ Health score calculation
- ✅ JSON file-based storage (no database setup needed)
- ✅ CORS enabled for frontend communication

## Setup

### Prerequisites
- Node.js 16+

### Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

### Running the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:5000`

## Data Storage

All data is stored as JSON files in the `backend/data/` directory:
- `users.json` - User accounts and authentication
- `expenses.json` - User expenses (organized by userId)
- `budgets.json` - User budgets (organized by userId)
- `streaks.json` - User streak data (organized by userId)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Expenses
- `POST /api/expenses` - Create new expense
- `GET /api/expenses/:userId` - Get all expenses for user
- `DELETE /api/expenses/:userId/:expenseId` - Delete expense

### Budget
- `POST /api/budget` - Set user budget
- `GET /api/budget/:userId` - Get user budget

### Health Score
- `GET /api/health-score/:userId` - Calculate health score

### Streaks
- `GET /api/streak/:userId` - Get user streak data

### User Data
- `GET /api/user-data/:userId` - Get all user data at once

## Architecture

```
backend/
├── server.js           # Main Express server
├── package.json        # Dependencies
├── data/               # JSON storage
│   ├── users.json
│   ├── expenses.json
│   ├── budgets.json
│   └── streaks.json
└── README.md          # This file
```

## Notes

- Passwords are hashed with a simple algorithm (use bcrypt in production!)
- JSON file storage works fine for single-server use (not suitable for production with multiple servers)
- For production, migrate to a proper database like PostgreSQL or MongoDB
- All data is persisted on the filesystem

## Future Improvements

- [ ] Migrate to PostgreSQL/MongoDB
- [ ] Use bcrypt for password hashing
- [ ] Add JWT tokens for session management
- [ ] Add input validation middleware
- [ ] Add logging
- [ ] Add testing
- [ ] Deploy to cloud (Heroku, AWS, etc.)
