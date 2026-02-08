import { useState, useEffect } from "react";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { MonthlySummary } from "./components/MonthlySummary";
import { BudgetPlanner } from "./components/BudgetPlanner";
import { HealthScore } from "./components/HealthScore";
import { SavingsStreak } from "./components/SavingsStreak";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Wallet, LogOut, User } from "lucide-react";
import { isAuthenticated, getCurrentUser, logoutUser, initializeDemoUser } from "./utils/authStorage";

interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budget, setBudget] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showSignup, setShowSignup] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    // Initialize demo user
    initializeDemoUser();

    const authenticated = isAuthenticated();
    if (authenticated) {
      const user = getCurrentUser();
      setCurrentUser(user);
      setIsLoggedIn(true);
    }
  }, []);

  // Load data from localStorage on mount and track daily login
  useEffect(() => {
    const savedExpenses = localStorage.getItem("pocketmate-expenses");
    const savedBudget = localStorage.getItem("pocketmate-budget");
    const savedCurrentStreak = localStorage.getItem("pocketmate-current-streak");
    const savedBestStreak = localStorage.getItem("pocketmate-best-streak");
    const lastLoginDate = localStorage.getItem("pocketmate-last-login");

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
    if (savedBudget) {
      setBudget(parseFloat(savedBudget));
    }
    if (savedCurrentStreak) {
      setCurrentStreak(parseInt(savedCurrentStreak));
    }
    if (savedBestStreak) {
      setBestStreak(parseInt(savedBestStreak));
    }

    // Track daily login for streaks
    const today = new Date().toDateString();
    if (lastLoginDate !== today) {
      const newCurrentStreak = (parseInt(savedCurrentStreak) || 0) + 1;
      const newBestStreak = Math.max(newCurrentStreak, parseInt(savedBestStreak) || 0);
      setCurrentStreak(newCurrentStreak);
      setBestStreak(newBestStreak);
      localStorage.setItem("pocketmate-current-streak", newCurrentStreak.toString());
      localStorage.setItem("pocketmate-best-streak", newBestStreak.toString());
      localStorage.setItem("pocketmate-last-login", today);
    }
  }, []);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("pocketmate-expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Save budget to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("pocketmate-budget", budget.toString());
  }, [budget]);

  const handleAddExpense = (expenseData: { amount: number; category: string; description: string }) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      ...expenseData,
      date: new Date().toISOString(),
    };
    setExpenses([newExpense, ...expenses]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const handleSetBudget = (newBudget: number) => {
    setBudget(newBudget);
  };

  const handleLoginSuccess = () => {
    const user = getCurrentUser();
    setCurrentUser(user);
    setIsLoggedIn(true);
    setShowSignup(false);
  };

  const handleSignupSuccess = () => {
    setShowSignup(false);
  };

  const handleLogout = () => {
    logoutUser();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setExpenses([]);
    setBudget(0);
    setCurrentStreak(0);
    setBestStreak(0);
  };

  // Show Login/Signup if not authenticated
  if (!isLoggedIn) {
    return showSignup ? (
      <Signup onSignupSuccess={handleSignupSuccess} onSwitchToLogin={() => setShowSignup(false)} />
    ) : (
      <Login onLoginSuccess={handleLoginSuccess} onSwitchToSignup={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  PocketMate
                </h1>
                <p className="text-sm text-gray-600">Smart expense tracking for students</p>
              </div>
            </div>

            {/* User Profile and Logout */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{currentUser?.name}</p>
                  <p className="text-xs text-gray-500">{currentUser?.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <BudgetPlanner 
              budget={budget} 
              expenses={expenses} 
              onSetBudget={handleSetBudget} 
            />
          </div>

          {/* Middle Column */}
          <div className="space-y-6">
            <ExpenseList 
              expenses={expenses.slice(0, 10)} 
              onDeleteExpense={handleDeleteExpense} 
            />
            <SavingsStreak currentStreak={currentStreak} bestStreak={bestStreak} expenses={expenses} />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <HealthScore budget={budget} expenses={expenses} />
            <MonthlySummary expenses={expenses} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500">
            PocketMate - Helping students manage their finances smarter 💰
          </p>
        </div>
      </footer>
    </div>
  );
}
