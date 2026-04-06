import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

export const CATEGORIES = [
  "Electricity Bill",
  "Rent",
  "Shopping",
  "Groceries",
  "Petrol",
  "Insurance",
  "Food & Dining",
  "Transport",
  "Entertainment",
  "Healthcare",
  "Other",
] as const;

export type Expense = {
  id: string;
  category: string;
  amount: number;
  description: string | null;
  expense_date: string;
  user_id: string;
};

export const useExpenses = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const expenses = useQuery({
    queryKey: ["expenses", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .order("expense_date", { ascending: false });
      if (error) throw error;
      return data as Expense[];
    },
    enabled: !!user,
  });

  const addExpense = useMutation({
    mutationFn: async (expense: { category: string; amount: number; description?: string; expense_date: string }) => {
      const { error } = await supabase.from("expenses").insert({ ...expense, user_id: user!.id });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["expenses"] }),
  });

  const deleteExpense = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("expenses").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["expenses"] }),
  });

  return { expenses: expenses.data || [], loading: expenses.isLoading, addExpense, deleteExpense };
};

export const useSalary = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const salary = useQuery({
    queryKey: ["salary", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("salary_settings")
        .select("*")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const setSalary = useMutation({
    mutationFn: async (monthly_salary: number) => {
      const { data: existing } = await supabase.from("salary_settings").select("id").maybeSingle();
      if (existing) {
        const { error } = await supabase.from("salary_settings").update({ monthly_salary }).eq("id", existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("salary_settings").insert({ monthly_salary, user_id: user!.id });
        if (error) throw error;
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["salary"] }),
  });

  return { salary: salary.data, loading: salary.isLoading, setSalary };
};
