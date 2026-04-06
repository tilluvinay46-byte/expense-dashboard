import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import type { Expense } from "@/hooks/useExpenses";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, parseISO, subMonths } from "date-fns";

const COLORS = [
  "hsl(160, 84%, 39%)", "hsl(200, 80%, 50%)", "hsl(38, 92%, 50%)",
  "hsl(340, 80%, 55%)", "hsl(260, 60%, 55%)", "hsl(20, 90%, 50%)",
  "hsl(80, 60%, 45%)", "hsl(300, 50%, 50%)", "hsl(180, 60%, 40%)",
  "hsl(0, 70%, 55%)", "hsl(120, 50%, 40%)",
];

interface ExpenseChartsProps {
  expenses: Expense[];
}

const ExpenseCharts = ({ expenses }: ExpenseChartsProps) => {
  const dailyData = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    const days = eachDayOfInterval({ start, end: end > now ? now : end });

    return days.map((day) => {
      const dayStr = format(day, "yyyy-MM-dd");
      const total = expenses
        .filter((e) => e.expense_date === dayStr)
        .reduce((sum, e) => sum + e.amount, 0);
      return { date: format(day, "dd MMM"), total };
    });
  }, [expenses]);

  const categoryData = useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const monthlyData = useMemo(() => {
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, i) => subMonths(now, 5 - i));
    return months.map((month) => {
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);
      const total = expenses
        .filter((e) => {
          const d = parseISO(e.expense_date);
          return d >= monthStart && d <= monthEnd;
        })
        .reduce((sum, e) => sum + e.amount, 0);
      return { month: format(month, "MMM yyyy"), total };
    });
  }, [expenses]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Daily Expenses (This Month)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="date" fontSize={11} tick={{ fill: "hsl(220, 10%, 46%)" }} />
              <YAxis fontSize={11} tick={{ fill: "hsl(220, 10%, 46%)" }} />
              <Tooltip formatter={(value: number) => [`₹${value.toFixed(2)}`, "Total"]} />
              <Bar dataKey="total" fill="hsl(160, 84%, 39%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Expenses by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`} labelLine={false} fontSize={11}>
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg">Monthly Expenses (Last 6 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
              <XAxis dataKey="month" fontSize={12} tick={{ fill: "hsl(220, 10%, 46%)" }} />
              <YAxis fontSize={12} tick={{ fill: "hsl(220, 10%, 46%)" }} />
              <Tooltip formatter={(value: number) => [`₹${value.toFixed(2)}`, "Total"]} />
              <Bar dataKey="total" fill="hsl(200, 80%, 50%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExpenseCharts;
