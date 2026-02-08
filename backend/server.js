import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Data file paths
const dataDir = path.join(__dirname, "data");
const usersFile = path.join(dataDir, "users.json");
const expensesFile = path.join(dataDir, "expenses.json");
const budgetsFile = path.join(dataDir, "budgets.json");
const streaksFile = path.join(dataDir, "streaks.json");

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files
function initializeDataFiles() {
  if (!fs.existsSync(usersFile)) {
    fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(expensesFile)) {
    fs.writeFileSync(expensesFile, JSON.stringify({}, null, 2));
  }
  if (!fs.existsSync(budgetsFile)) {
    fs.writeFileSync(budgetsFile, JSON.stringify({}, null, 2));
  }
  if (!fs.existsSync(streaksFile)) {
    fs.writeFileSync(streaksFile, JSON.stringify({}, null, 2));
  }
}

// Helper functions to read/write data
function readUsers() {
  return JSON.parse(fs.readFileSync(usersFile, "utf-8"));
}

function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

function readExpenses() {
  return JSON.parse(fs.readFileSync(expensesFile, "utf-8"));
}

function writeExpenses(expenses) {
  fs.writeFileSync(expensesFile, JSON.stringify(expenses, null, 2));
}

function readBudgets() {
  return JSON.parse(fs.readFileSync(budgetsFile, "utf-8"));
}

function writeBudgets(budgets) {
  fs.writeFileSync(budgetsFile, JSON.stringify(budgets, null, 2));
}

function readStreaks() {
  return JSON.parse(fs.readFileSync(streaksFile, "utf-8"));
}

function writeStreaks(streaks) {
  fs.writeFileSync(streaksFile, JSON.stringify(streaks, null, 2));
}

// Simple password hash
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

// Initialize
initializeDataFiles();

// ============ AUTH ROUTES ============

app.post("/api/auth/register", (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: "Password must be 6+ characters" });
  }

  const users = readUsers();
  if (users.some((u) => u.email === email)) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }

  const newUser = {
    id: uuidv4(),
    email,
    password: hashPassword(password),
    name,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeUsers(users);

  // Initialize user data
  const expenses = readExpenses();
  const budgets = readBudgets();
  const streaks = readStreaks();

  expenses[newUser.id] = [];
  budgets[newUser.id] = 0;
  streaks[newUser.id] = { current: 0, best: 0, lastLogin: null };

  writeExpenses(expenses);
  writeBudgets(budgets);
  writeStreaks(streaks);

  res.status(201).json({ success: true, message: "User registered", user: { ...newUser, password: "" } });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password required" });
  }

  const users = readUsers();
  const user = users.find((u) => u.email === email && u.password === hashPassword(password));

  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  // Update streak on login
  const streaks = readStreaks();
  const today = new Date().toDateString();
  const userStreak = streaks[user.id] || { current: 0, best: 0, lastLogin: null };

  if (userStreak.lastLogin !== today) {
    userStreak.current += 1;
    userStreak.best = Math.max(userStreak.current, userStreak.best);
    userStreak.lastLogin = today;
  }

  streaks[user.id] = userStreak;
  writeStreaks(streaks);

  res.json({
    success: true,
    message: "Login successful",
    user: { ...user, password: "" },
    streak: userStreak,
  });
});

// ============ EXPENSE ROUTES ============

app.post("/api/expenses", (req, res) => {
  const { userId, amount, category, description, date } = req.body;

  if (!userId || !amount || !category) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const expenses = readExpenses();
  if (!expenses[userId]) {
    expenses[userId] = [];
  }

  const newExpense = {
    id: uuidv4(),
    amount,
    category,
    description: description || "",
    date: date || new Date().toISOString(),
  };

  expenses[userId].push(newExpense);
  writeExpenses(expenses);

  res.status(201).json({ success: true, expense: newExpense });
});

app.get("/api/expenses/:userId", (req, res) => {
  const { userId } = req.params;
  const expenses = readExpenses();
  res.json({ success: true, expenses: expenses[userId] || [] });
});

app.delete("/api/expenses/:userId/:expenseId", (req, res) => {
  const { userId, expenseId } = req.params;
  const expenses = readExpenses();

  if (expenses[userId]) {
    expenses[userId] = expenses[userId].filter((e) => e.id !== expenseId);
    writeExpenses(expenses);
  }

  res.json({ success: true });
});

// ============ BUDGET ROUTES ============

app.post("/api/budget", (req, res) => {
  const { userId, amount } = req.body;

  if (!userId || amount === undefined) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  const budgets = readBudgets();
  budgets[userId] = amount;
  writeBudgets(budgets);

  res.json({ success: true, budget: amount });
});

app.get("/api/budget/:userId", (req, res) => {
  const { userId } = req.params;
  const budgets = readBudgets();
  res.json({ success: true, budget: budgets[userId] || 0 });
});

// ============ HEALTH SCORE ROUTE ============

app.get("/api/health-score/:userId", (req, res) => {
  const { userId } = req.params;

  const expenses = readExpenses();
  const budgets = readBudgets();
  const budget = budgets[userId] || 0;
  const userExpenses = expenses[userId] || [];

  if (budget === 0) {
    return res.json({
      success: true,
      score: 75,
      factors: [
        "🎯 Set a monthly budget to get personalized recommendations",
        "📊 No spending tracked yet",
        "✅ Perfect time to establish good spending habits!",
      ],
    });
  }

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = userExpenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const totalSpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const percentageUsed = (totalSpent / budget) * 100;
  const remainingBudget = Math.max(0, budget - totalSpent);

  let score = 100;
  const factors = [];

  // Budget usage
  if (percentageUsed > 120) {
    score -= 40;
    factors.push("⚠️ Budget exceeded by 20%+ - reduce spending immediately");
  } else if (percentageUsed > 100) {
    score -= 35;
    factors.push("❌ Budget exceeded - try to spend less");
  } else if (percentageUsed > 90) {
    score -= 20;
    factors.push("⚠️ Critical budget level - be very careful");
  } else if (percentageUsed > 75) {
    score -= 15;
    factors.push("⚡ Close to budget limit - watch your spending");
  } else if (percentageUsed > 60) {
    score -= 8;
    factors.push("👍 Good budget management - stay on track");
  } else if (percentageUsed > 40) {
    score -= 3;
    factors.push("🌟 Excellent budget control");
  } else {
    factors.push("🎯 Outstanding budget management!");
  }

  // Spending frequency
  const daysWithSpending = new Set(
    monthlyExpenses.map((exp) => new Date(exp.date).toDateString())
  ).size;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const spendingFrequency = (daysWithSpending / daysInMonth) * 100;

  if (spendingFrequency > 90) {
    score -= 30;
    factors.push("🛑 Spending every day - consider reducing frequency");
  } else if (spendingFrequency > 70) {
    score -= 20;
    factors.push("⚠️ Very frequent spending - try to consolidate");
  } else if (spendingFrequency > 50) {
    score -= 10;
    factors.push("📊 Moderate spending frequency");
  } else if (spendingFrequency > 30) {
    score -= 3;
    factors.push("✅ Good spending frequency control");
  } else {
    factors.push("🏆 Excellent spending frequency - well managed");
  }

  // Transaction size
  const avgTransaction = totalSpent / (monthlyExpenses.length || 1);
  const largeTransactions = monthlyExpenses.filter((exp) => exp.amount > avgTransaction * 2.5).length;

  if (monthlyExpenses.length > 0) {
    if (largeTransactions > monthlyExpenses.length * 0.4) {
      score -= 20;
      factors.push("💸 Too many large expenses - review major purchases");
    } else if (largeTransactions > monthlyExpenses.length * 0.2) {
      score -= 10;
      factors.push("📌 Several large expenses detected");
    } else if (largeTransactions > 0) {
      score -= 3;
      factors.push("💰 Some large expenses - monitor them");
    } else {
      factors.push("💎 Consistent spending pattern - well balanced");
    }
  }

  // Savings rate
  const savingsRate = (remainingBudget / budget) * 100;
  if (savingsRate >= 50) {
    score += 5;
    factors.push("🎉 Excellent savings rate - 50%+ remaining!");
  } else if (savingsRate >= 30) {
    score += 3;
    factors.push("💪 Good savings rate - keep it up!");
  }

  res.json({
    success: true,
    score: Math.max(0, Math.min(100, score)),
    factors,
    totalSpent,
    percentageUsed: Math.round(percentageUsed),
  });
});

// ============ STREAK ROUTES ============

app.get("/api/streak/:userId", (req, res) => {
  const { userId } = req.params;
  const streaks = readStreaks();
  const userStreak = streaks[userId] || { current: 0, best: 0, lastLogin: null };
  res.json({ success: true, streak: userStreak });
});

// ============ USER DATA ROUTE ============

app.get("/api/user-data/:userId", (req, res) => {
  const { userId } = req.params;

  const expenses = readExpenses();
  const budgets = readBudgets();
  const streaks = readStreaks();

  res.json({
    success: true,
    expenses: expenses[userId] || [],
    budget: budgets[userId] || 0,
    streak: streaks[userId] || { current: 0, best: 0, lastLogin: null },
  });
});

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`✅ PocketMate Backend running on http://localhost:${PORT}`);
  console.log("📁 Data stored in: " + dataDir);
});
