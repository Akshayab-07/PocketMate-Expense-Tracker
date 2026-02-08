import { Card } from "./ui/layout";
import { Activity, TrendingUp, TrendingDown } from "lucide-react";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface HealthScoreProps {
  budget: number;
  expenses: Expense[];
}

export function HealthScore({ budget, expenses }: HealthScoreProps) {
  const calculateHealthScore = (): { score: number; factors: string[] } => {
    // If no budget is set, start with 75 (good score) to encourage setting budget
    if (budget === 0) {
      return {
        score: 75,
        factors: [
          "🎯 Set a monthly budget to get personalized recommendations",
          "📊 No spending tracked yet",
          "✅ Perfect time to establish good spending habits!",
        ],
      };
    }

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
    });

    const totalSpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const percentageUsed = (totalSpent / budget) * 100;
    const remainingBudget = Math.max(0, budget - totalSpent);

    let score = 100;
    const factors: string[] = [];

    // Factor 1: Budget usage (40 points max) - Updated scoring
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

    // Factor 2: Spending frequency (30 points max) - Updated scoring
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

    // Factor 3: Transaction size pattern (20 points max) - Updated scoring
    const avgTransaction = totalSpent / (monthlyExpenses.length || 1);
    const largeTransactions = monthlyExpenses.filter(
      (exp) => exp.amount > avgTransaction * 2.5
    ).length;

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

    // Factor 4: Savings rate (10 points bonus)
    const savingsRate = remainingBudget / budget * 100;
    if (savingsRate >= 50) {
      score += 5;
      factors.push("🎉 Excellent savings rate - 50%+ remaining!");
    } else if (savingsRate >= 30) {
      score += 3;
      factors.push("💪 Good savings rate - keep it up!");
    }

    return { score: Math.max(0, Math.min(100, score)), factors };
  };

  const { score, factors } = calculateHealthScore();

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-green-500 to-green-600";
    if (score >= 60) return "from-yellow-500 to-yellow-600";
    if (score >= 40) return "from-orange-500 to-orange-600";
    return "from-red-500 to-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Improvement";
  };

  return (
    <Card className="p-6">
      <h2 className="mb-6 flex items-center gap-2">
        <Activity className="h-5 w-5 text-purple-600" />
        Finance Health Score
      </h2>

      <div className="flex flex-col items-center mb-6">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#e5e7eb"
              strokeWidth="16"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="url(#scoreGradient)"
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${(score / 100) * 502.65} 502.65`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" className={`${getScoreGradient(score).split(" ")[0].replace("from-", "")}`} stopColor="currentColor" />
                <stop offset="100%" className={`${getScoreGradient(score).split(" ")[1].replace("to-", "")}`} stopColor="currentColor" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-5xl font-bold ${getScoreColor(score)}`}>{score}</span>
            <span className="text-sm text-gray-500 mt-1">/100</span>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className={`text-xl font-semibold ${getScoreColor(score)}`}>
            {getScoreLabel(score)}
          </p>
          <p className="text-sm text-gray-500">Financial Health</p>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          {score >= 60 ? (
            <TrendingUp className="h-4 w-4 text-green-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-orange-600" />
          )}
          Factors Affecting Your Score
        </h3>
        <ul className="space-y-2">
          {factors.map((factor, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="text-purple-600 mt-0.5">•</span>
              <span>{factor}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
