import { Card } from "./ui/layout";
import { Flame, Trophy, Calendar } from "lucide-react";

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface SavingsStreakProps {
  expenses: Expense[];
  currentStreak: number;
  bestStreak: number;
}

export function SavingsStreak({ currentStreak, bestStreak }: SavingsStreakProps) {

  const getStreakMessage = () => {
    if (currentStreak === 0) return "Spent today - start a new streak tomorrow!";
    if (currentStreak === 1) return "1 day without spending - keep going!";
    if (currentStreak < 7) return "Building momentum!";
    if (currentStreak < 14) return "Impressive streak!";
    return "Amazing self-control!";
  };

  const getStreakColor = () => {
    if (currentStreak === 0) return "text-gray-600";
    if (currentStreak < 3) return "text-blue-600";
    if (currentStreak < 7) return "text-purple-600";
    return "text-orange-600";
  };

  return (
    <Card className="p-6">
      <h2 className="mb-6 flex items-center gap-2">
        <Flame className="h-5 w-5 text-orange-500" />
        Savings Streak
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
          <div className="flex justify-center mb-2">
            <Flame className={`h-8 w-8 ${getStreakColor()}`} />
          </div>
          <p className="text-sm text-gray-600 mb-1">Current Streak</p>
          <p className={`text-3xl font-bold ${getStreakColor()}`}>{currentStreak}</p>
          <p className="text-xs text-gray-500 mt-1">days</p>
        </div>

        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
          <div className="flex justify-center mb-2">
            <Trophy className="h-8 w-8 text-purple-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Best Streak</p>
          <p className="text-3xl font-bold text-purple-600">{bestStreak}</p>
          <p className="text-xs text-gray-500 mt-1">days</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <Calendar className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-blue-800">{getStreakMessage()}</p>
            <p className="text-xs text-blue-600 mt-1">
              {currentStreak > 0
                ? `You haven't spent money in ${currentStreak} day${currentStreak > 1 ? "s" : ""}`
                : "Try to go a day without spending to start a streak"}
            </p>
          </div>
        </div>

        {currentStreak > bestStreak && currentStreak > 0 && (
          <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
            <Trophy className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-green-800">New Record! 🎉</p>
              <p className="text-xs text-green-600">
                You've set a new personal best!
              </p>
            </div>
          </div>
        )}

        <div className="pt-3 border-t">
          <h3 className="text-sm font-semibold mb-2">Streak Milestones</h3>
          <div className="space-y-2">
            {[
              { days: 3, label: "Great Start", icon: "🌱" },
              { days: 7, label: "Week Warrior", icon: "⭐" },
              { days: 14, label: "Two Weeks Strong", icon: "💪" },
              { days: 30, label: "Month Master", icon: "🏆" },
            ].map((milestone) => (
              <div
                key={milestone.days}
                className={`flex items-center justify-between text-sm p-2 rounded ${
                  currentStreak >= milestone.days
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-400"
                }`}
              >
                <span>
                  {milestone.icon} {milestone.label}
                </span>
                <span className="font-semibold">{milestone.days} days</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
