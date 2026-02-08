import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TrendingUp } from "lucide-react";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface MonthlySummaryProps {
  expenses: Expense[];
}

const COLORS: Record<string, string> = {
  Food: "#f97316",
  Travel: "#3b82f6",
  Rent: "#10b981",
  Studies: "#8b5cf6",
  Others: "#6b7280",
};

export function MonthlySummary({ expenses }: MonthlySummaryProps) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });

  const totalSpent = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryData = monthlyExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
  }));

  const barData = Object.entries(categoryData).map(([name, value]) => ({
    category: name,
    amount: value,
  }));

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-purple-600" />
          Monthly Summary
        </h2>
        <div className="text-right">
          <p className="text-sm text-gray-500">Total Spent</p>
          <p className="text-2xl font-bold text-purple-600">₹{totalSpent.toFixed(2)}</p>
        </div>
      </div>

      {monthlyExpenses.length === 0 ? (
        <p className="text-center py-8 text-gray-500">No expenses this month</p>
      ) : (
        <Tabs defaultValue="pie" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pie">Pie Chart</TabsTrigger>
            <TabsTrigger value="bar">Bar Chart</TabsTrigger>
          </TabsList>

          <TabsContent value="pie" className="mt-4">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="bar" className="mt-4">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                <Bar dataKey="amount" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>
      )}

      {monthlyExpenses.length > 0 && (
        <div className="mt-6 space-y-2">
          <h3 className="text-sm font-semibold">Category Breakdown</h3>
          {Object.entries(categoryData)
            .sort(([, a], [, b]) => b - a)
            .map(([category, amount]) => {
              const percentage = ((amount / totalSpent) * 100).toFixed(1);
              return (
                <div key={category} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[category] }}
                    />
                    <span>{category}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">₹{amount.toFixed(2)}</span>
                    <span className="text-gray-500 ml-2">({percentage}%)</span>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </Card>
  );
}
