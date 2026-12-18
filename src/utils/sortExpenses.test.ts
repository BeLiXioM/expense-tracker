import { test, expect } from "vitest";
import { sortExpenses } from "./sortExpenses";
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
    id: 3,
    name: "Морковь",
    summary: 100,
    category: "Продукты",
    data: "2026-12-10",
  },
  {
    id: 2,
    name: "Морковь",
    summary: 900,
    category: "Продукты",
    data: "2026-12-10",
  },
];

test("Сортирует по сумме от меньшей к большей", () => {
    const sorted = sortExpenses(expenses, "asc");
    const res = sorted.map((expense) => expense.summary)
    expect(res).toEqual([100, 500, 900]);
})

test("Сортирует по сумме от большей к меньшей", () => {
    const sorted = sortExpenses(expenses, "desc");
    const res = sorted.map((expense) => expense.summary)
    expect(res).toEqual([900, 500, 100]);
})

test("Показывает новые расходы первыми", () =>{
    const newe = sortExpenses(expenses, "newest");
    const res = newe.map((expense) => expense.id);
    expect(res).toEqual([3, 2, 1]);
})

test("Показывает старые расходы первыми", () =>{
    const old = sortExpenses(expenses, "oldest");
    const res = old.map((expense) => expense.id);
    expect(res).toEqual([1, 2, 3]);
})

test("Не изменяет исходный массив", () =>{
    const original = [...expenses];
    sortExpenses(original, "newest");
    const res = original.map((expense) => expense.id);
    expect(res).toEqual([1, 3, 2]);
})

test("Возвращает пустой массив для пустого списка", () =>{
    expect(sortExpenses([], "asc")).toEqual([]);
})