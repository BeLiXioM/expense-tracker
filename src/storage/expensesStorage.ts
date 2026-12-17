import type { Expense } from "../types";
import { isExpense } from "../utils/isExpense";

export function loadExpenses(): Expense[] {
  try {
    const savedExpenses = localStorage.getItem("expenses");
    if (savedExpenses === null) {
      return [];
    }
    const parsed: unknown = JSON.parse(savedExpenses);
    if(!Array.isArray(parsed)){
      return [];
    }
    if (!parsed.every(isExpense)) {
  return [];
}

return parsed;
  } catch {
    return [];
  }
  
}