import { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Wallet, AlertTriangle, CheckCircle, Edit2 } from "lucide-react";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface BudgetPlannerProps {
  budget: number;
  expenses: Expense[];
  onSetBudget: (budget: number) => void;
}

export function BudgetPlanner({ budget, expenses, onSetBudget }: BudgetPlannerProps) {
  const [isEditing, setIsEditing] = useState(budget === 0);
  const [budgetInput, setBudgetInput] = useState(budget.toString());

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const totalSpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetLeft = budget - totalSpent;
  const percentageUsed = budget > 0 ? (totalSpent / budget) * 100 : 0;

  const handleSaveBudget = () => {
    const newBudget = parseFloat(budgetInput);
    if (newBudget > 0) {
      onSetBudget(newBudget);
      setIsEditing(false);
    }
  };

  const getStatusColor = () => {
    if (percentageUsed >= 100) return "text-red-600";
    if (percentageUsed >= 80) return "text-orange-600";
    return "text-green-600";
  };

  const getProgressColor = () => {
    if (percentageUsed >= 100) return "bg-red-600";
    if (percentageUsed >= 80) return "bg-orange-600";
    return "bg-green-600";
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2">
          <Wallet className="h-5 w-5 text-purple-600" />
          Budget Planner
        </h2>
        {!isEditing && budget > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="text-purple-600"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Set Monthly Budget (₹)</label>
            <Input
              type="number"
              step="0.01"
              placeholder="Enter your budget"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="mt-1"
            />
          </div>
          <Button onClick={handleSaveBudget} className="w-full bg-purple-600 hover:bg-purple-700">
            Save Budget
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Monthly Budget</p>
              <p className="text-2xl font-bold">₹{budget.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Spent</p>
              <p className={`text-2xl font-bold ${getStatusColor()}`}>₹{totalSpent.toFixed(2)}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Budget Progress</span>
              <span className={`font-semibold ${getStatusColor()}`}>
                {percentageUsed.toFixed(1)}%
              </span>
            </div>
            <div className="relative">
              <Progress value={Math.min(percentageUsed, 100)} className="h-3" />
              <div
                className={`absolute top-0 left-0 h-3 rounded-full transition-all ${getProgressColor()}`}
                style={{ width: `${Math.min(percentageUsed, 100)}%` }}
              />
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Budget Remaining</span>
              <span className={`text-xl font-bold ${budgetLeft >= 0 ? "text-green-600" : "text-red-600"}`}>
                ₹{budgetLeft.toFixed(2)}
              </span>
            </div>
          </div>

          {percentageUsed >= 100 && (
            <div className="flex items-start gap-2 p-3 bg-red-50 rounded-lg border border-red-200">
              <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800">Budget Exceeded!</p>
                <p className="text-xs text-red-600">
                  You've spent ₹{(totalSpent - budget).toFixed(2)} more than your budget.
                </p>
              </div>
            </div>
          )}

          {percentageUsed >= 80 && percentageUsed < 100 && (
            <div className="flex items-start gap-2 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <AlertTriangle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-orange-800">Almost at your limit!</p>
                <p className="text-xs text-orange-600">
                  You have ₹{budgetLeft.toFixed(2)} remaining this month.
                </p>
              </div>
            </div>
          )}

          {percentageUsed < 80 && totalSpent > 0 && (
            <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-green-800">You're doing great!</p>
                <p className="text-xs text-green-600">Keep up the good spending habits.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
