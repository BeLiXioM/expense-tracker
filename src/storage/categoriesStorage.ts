import type { ExpenseCategory } from "../types";

const defaultCategories: ExpenseCategory[] = [
  "Продукты",
  "Транспорт",
  "Развлечение",
  "Другое",
];

export function loadCategories(): ExpenseCategory[] {
  try {
    const saved = localStorage.getItem("expenseCategories");

    if (saved === null) {
      return [...defaultCategories];
    }

    const parsed: unknown = JSON.parse(saved);

    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (category: unknown): category is string =>
          typeof category === "string" && category.trim().length > 0
      )
    ) {
      return [...defaultCategories];
    }

    return [...new Set([...defaultCategories, ...parsed])];
  } catch {
    return [...defaultCategories];
  }
}