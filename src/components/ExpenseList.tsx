import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Expense } from "@/hooks/useExpenses";
import { useExpenses } from "@/hooks/useExpenses";
import { Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";

const categoryColors: Record<string, string> = {
  "Electricity Bill": "bg-amber-100 text-amber-800",
  "Rent": "bg-blue-100 text-blue-800",
  "Shopping": "bg-pink-100 text-pink-800",
  "Groceries": "bg-green-100 text-green-800",
  "Petrol": "bg-orange-100 text-orange-800",
  "Insurance": "bg-purple-100 text-purple-800",
  "Food & Dining": "bg-red-100 text-red-800",
  "Transport": "bg-cyan-100 text-cyan-800",
  "Entertainment": "bg-indigo-100 text-indigo-800",
  "Healthcare": "bg-teal-100 text-teal-800",
  "Other": "bg-gray-100 text-gray-800",
};

interface ExpenseListProps {
  expenses: Expense[];
}

const ExpenseList = ({ expenses }: ExpenseListProps) => {
  const { deleteExpense } = useExpenses();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No expenses yet. Add your first expense!</p>
        ) : (
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
            {expenses.slice(0, 20).map((expense) => (
              <div key={expense.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className={categoryColors[expense.category] || categoryColors["Other"]}>
                      {expense.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {format(parseISO(expense.expense_date), "dd MMM yyyy")}
                    </span>
                  </div>
                  {expense.description && (
                    <p className="text-sm text-muted-foreground truncate">{expense.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className="font-semibold text-foreground">₹{expense.amount.toFixed(2)}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteExpense.mutate(expense.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ExpenseList;
