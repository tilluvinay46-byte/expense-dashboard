import { useMemo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useExpenses } from "@/hooks/useExpenses";
import SalaryCard from "@/components/SalaryCard";
import AddExpenseDialog from "@/components/AddExpenseDialog";
import ExpenseCharts from "@/components/ExpenseCharts";
import ExpenseList from "@/components/ExpenseList";
import { Button } from "@/components/ui/button";
import { LogOut, Wallet } from "lucide-react";
import { startOfMonth, endOfMonth, parseISO } from "date-fns";

const Dashboard = () => {
  const { user, signOut } = useAuth();

  const { expenses, loading } = useExpenses();

  const currentMonthExpenses = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    return expenses.filter((e) => {
      const d = parseISO(e.expense_date);
      return d >= start && d <= end;
    });
  }, [expenses]);

  const totalThisMonth = useMemo(
    () => currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    [currentMonthExpenses]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">ExpenseTracker</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">{user?.email || user?.phone}</span>
            <AddExpenseDialog />
            <Button variant="ghost" size="icon" onClick={signOut}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <SalaryCard totalExpenses={totalThisMonth} />
        <ExpenseCharts expenses={expenses} />
        <ExpenseList expenses={currentMonthExpenses} />
      </main>
    </div>
  );
};

export default Dashboard;
