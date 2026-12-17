import { test, expect } from "vitest";
import { isExpense } from "./isExpense";
import type { Expense } from "../types";

const validExpense: Expense = {
    id: 1,
  name: "Покупка продуктов",
  summary: 2500,
  category: "Продукты",
  data: "2026-12-17",
};

test("Принимает корректный расход", () => {
    expect(isExpense(validExpense)).toBe(true);
});

test("Отклоняет сумму строкой", () => {
    const invalidExpense = {
    ...validExpense,
    summary: "2500",
  };
  expect(isExpense(invalidExpense)).toBe(false);
});

test("Cумма равна нулю", () => {
    const zero = {
    ...validExpense,
    summary: 0,
  };
    expect(isExpense(zero)).toBe(false);
});

test("Cумма отрицательная", () => {
    const inval = {
    ...validExpense,
    summary: -100,
  };
    expect(isExpense(inval)).toBe(false);
});

test("Некорректная категория", () => {
    const inval = {
    ...validExpense,
    category: "Одежда",
  };
    expect(isExpense(inval)).toBe(false);
});

test("Отклоняет null", () => {
    expect(isExpense(null)).toBe(false);
});