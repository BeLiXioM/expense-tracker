import type { Expense } from "../types";
import type { SortOrder } from "../types";

export function sortExpenses(expenses: Expense[], sortOrder: SortOrder): Expense[]{
    return [...expenses].sort((a, b) => {
  if (sortOrder === "newest") {
    return b.id - a.id;
  }

  if (sortOrder === "oldest") {
    return a.id - b.id;
  }

  return sortOrder === "desc" ? b.summary - a.summary : a.summary - b.summary;})
}