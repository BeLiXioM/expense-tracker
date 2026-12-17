import { test, expect, vi, afterEach} from "vitest";
import { loadExpenses } from "./expensesStorage";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("Возвращает пустой массив если нет данных", () => {
    vi.stubGlobal("localStorage", {
  getItem: () => null,
});
expect(loadExpenses()).toEqual([]);
})

test("Возвращает пустой массив при поврежденном json", () => {
    vi.stubGlobal("localStorage", {
  getItem: () => "не json",
});
expect(loadExpenses()).toEqual([]);
})

test("Восстанавливает конкретные расходы", () => {
    const savedExpenses = [{
    id: 1,
    name: "Покупка продуктов",
    summary: 2500,
    category: "Продукты",
    data: "2026-12-17",
    }]
    vi.stubGlobal("localStorage", {
  getItem: () => JSON.stringify(savedExpenses),
});
expect(loadExpenses()).toEqual(savedExpenses);
})

test("Отклоняет сохраненный расход с суммой строкой", () => {
    const savedExpenses = [{
    id: 1,
    name: "Покупка продуктов",
    summary: "2500",
    category: "Продукты",
    data: "2026-12-17",
    }]
    vi.stubGlobal("localStorage", {
  getItem: () => JSON.stringify(savedExpenses),
});
expect(loadExpenses()).toEqual([]);
})