import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSalary } from "@/hooks/useExpenses";
import { useToast } from "@/hooks/use-toast";
import { Wallet, IndianRupee, TrendingDown, PiggyBank } from "lucide-react";

interface SalaryCardProps {
  totalExpenses: number;
}

const SalaryCard = ({ totalExpenses }: SalaryCardProps) => {
  const { salary, setSalary } = useSalary();
  const [editing, setEditing] = useState(false);
  const [salaryInput, setSalaryInput] = useState("");
  const { toast } = useToast();

  const monthlySalary = salary?.monthly_salary || 0;
  const remaining = monthlySalary - totalExpenses;
  const spentPercent = monthlySalary > 0 ? Math.min((totalExpenses / monthlySalary) * 100, 100) : 0;

  const handleSave = async () => {
    const val = parseFloat(salaryInput);
    if (isNaN(val) || val <= 0) return;
    try {
      await setSalary.mutateAsync(val);
      setEditing(false);
      toast({ title: "Salary updated!" });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="gradient-primary border-0">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-foreground/80">Monthly Salary</p>
              {editing ? (
                <div className="flex gap-2 mt-1">
                  <Input className="h-8 w-28 bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50" placeholder="Amount" value={salaryInput} onChange={(e) => setSalaryInput(e.target.value)} type="number" />
                  <Button size="sm" variant="secondary" onClick={handleSave} className="h-8">Save</Button>
                </div>
              ) : (
                <p className="text-2xl font-bold text-primary-foreground mt-1 cursor-pointer" onClick={() => { setEditing(true); setSalaryInput(monthlySalary.toString()); }}>
                  ₹{monthlySalary.toLocaleString()}
                </p>
              )}
            </div>
            <Wallet className="w-10 h-10 text-primary-foreground/40" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Spent</p>
              <p className="text-2xl font-bold text-foreground mt-1">₹{totalExpenses.toLocaleString()}</p>
            </div>
            <IndianRupee className="w-10 h-10 text-destructive/40" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Remaining</p>
              <p className={`text-2xl font-bold mt-1 ${remaining >= 0 ? "text-primary" : "text-destructive"}`}>
                ₹{remaining.toLocaleString()}
              </p>
            </div>
            <PiggyBank className="w-10 h-10 text-primary/40" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Spent %</p>
              <p className="text-2xl font-bold text-foreground mt-1">{spentPercent.toFixed(1)}%</p>
            </div>
            <TrendingDown className="w-10 h-10 text-muted-foreground/40" />
          </div>
          <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${spentPercent > 80 ? "bg-destructive" : "bg-primary"}`}
              style={{ width: `${spentPercent}%` }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalaryCard;
