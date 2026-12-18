import type { Expense } from "../types";
import type { ExpenseCategory } from "../types";

export function filterExpenses(expenses: Expense[], categoryFilter: ExpenseCategory | "all", dateFrom: string, dateTo: string): Expense[]{
    return (categoryFilter ==="all" ? expenses 
  : expenses.filter(expense => expense.category === categoryFilter)
  ).filter(expense => dateFrom === "" || expense.data >= dateFrom)
  .filter(expense => dateTo === "" || expense.data <= dateTo);
}