export type ExpenseCategory = string;

export type Expense = {
  id: number;
  name: string;
  summary: number;
  category: ExpenseCategory;
  data: string;
}

export type SortOrder = "newest" | "oldest" | "asc" | "desc"; 