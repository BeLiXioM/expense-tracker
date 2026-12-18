import { test, expect } from "vitest";
import { filterExpenses } from "./filterExpenses";
import type { Expense } from "../types";

const expenses: Expense[] = [
  {
    id: 1,
    name: "Морковь",
    summary: 500,
    category: "Продукты",
    data: "2026-12-10",
  },
  {
    id: 2,
    name: "Lada",
    summary: 10000,
    category: "Транспорт",
    data: "2026-12-15",
  },
  {
    id: 3,
    name: "Яблоко",
    summary: 900,
    category: "Продукты",
    data: "2026-12-20",
  },
];

test("Без фильтров возвращает все расходы", () => {
    const filter = filterExpenses(expenses, "all", "", "");
    expect(filter).toEqual(expenses);
})

test("Оставляет расходы выбранной категории", () => {
    const filter = filterExpenses(expenses, "Продукты", "", "");
    const res = filter.map((expense) => expense.id)
    expect(res).toEqual([1,3]);
})

test("Включает начальную дату диапозона", () => {
    const filter = filterExpenses(expenses, "all", "2026-12-15", "");
    const res = filter.map((expense) => expense.id)
    expect(res).toEqual([2, 3]);
})

test("Включает конечную дату диапозона", () => {
    const filter = filterExpenses(expenses, "all", "", "2026-12-15");
    const res = filter.map((expense) => expense.id)
    expect(res).toEqual([1, 2]);
})

test("Включает конечную и начальную дату диапозона", () => {
    const filter = filterExpenses(expenses, "all", "2026-12-15", "2026-12-15");
    const res = filter.map((expense) => expense.id)
    expect(res).toEqual([2]);
})

test("Включает категорию, конечную и начальную дату диапозона", () => {
    const filter = filterExpenses(expenses, "Продукты", "2026-12-15", "2026-12-20");
    const res = filter.map((expense) => expense.id)
    expect(res).toEqual([3]);
})