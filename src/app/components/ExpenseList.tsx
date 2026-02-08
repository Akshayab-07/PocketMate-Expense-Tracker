import { Trash2, Calendar } from "lucide-react";
import { Card } from "./ui/layout";
import { Button } from "./ui/inputs";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

const categoryColors: Record<string, string> = {
  Food: "bg-orange-100 text-orange-700",
  Travel: "bg-blue-100 text-blue-700",
  Rent: "bg-green-100 text-green-700",
  Studies: "bg-purple-100 text-purple-700",
  Others: "bg-gray-100 text-gray-700",
};

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  };

  return (
    <Card className="p-6">
      <h2 className="mb-4">Recent Expenses</h2>
      <div className="space-y-3">
        {expenses.length === 0 ? (
          <p className="text-center py-8 text-gray-500">No expenses yet. Start tracking!</p>
        ) : (
          expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      categoryColors[expense.category]
                    }`}
                  >
                    {expense.category}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(expense.date)}
                  </span>
                </div>
                {expense.description && (
                  <p className="text-sm text-gray-600">{expense.description}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-lg">₹{expense.amount.toFixed(2)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteExpense(expense.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
