import { useState } from 'react';
import './App.css'
import type { Expense, ExpenseCategory } from './types'
import { ExpenseItem } from "./components/ExpenseItem";
import { ExpenseSummary } from './components/ExpenseSummaryProps';
import { useEffect } from 'react';

function isExpense(value: unknown): value is Expense{
  if (typeof value !== "object" ||  value === null){
    return false;
  }
  if (!("id" in value)){
    return false;
  }
  if (typeof value.id !== "number"){
    return false;
  }
  if (!("name" in value)){
    return false;
  }
  if (typeof value.name !== "string"){
    return false;
  }
  if (!("summary" in value )){
    return false;
  }
  if (typeof value.summary !== "number"){
    return false;
  }
  if(!Number.isFinite(value.summary) || value.summary <= 0){
    return false;
  }
    if (!("data" in value)){
    return false;
  }
  if (typeof value.data !== "string"){
    return false;
  }
    if (!("category" in value)){
    return false;
  }
  return value.category === "Продукты" || value.category === "Транспорт" || 
  value.category === "Развлечение"
  || value.category === "Другое";
}

function loadExpenses(): Expense[] {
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

function App() {
  const [expenses, setExpenses] = useState<Expense[]> (loadExpenses); 
  const [expenseName, setExpenseName] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [dateInput, setDateInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Продукты");
  const [formError, setFormError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const categories: ExpenseCategory[] = ["Продукты","Транспорт", "Развлечение", "Другое"];
  const totalExpenses = expenses.reduce((total, item) => {
    return total + item.summary;
  }, 0)
  const visibleExpenses = (categoryFilter ==="all" ? expenses 
  : expenses.filter(expense => expense.category === categoryFilter)
  ).filter(expense => dateFrom === "" || expense.data >= dateFrom)
  .filter(expense => dateTo === "" || expense.data <= dateTo);
  const visibleTotal = visibleExpenses.reduce((total, item) => {
    return total + item.summary;
  }, 0)

  function handleStartEdit(expenseId: number): void{
    const exp = expenses.find(product => product.id === expenseId);
    if (exp === undefined){
      setFormError("Запись не найдена");
      return;
    }
    setEditingId(exp.id);
    setExpenseName(exp.name);
    setDateInput(exp.data);
    setAmountInput(String(exp.summary));
    setCategoryInput(exp.category);
    setFormError("")
  }

  function handleAddExpense(): void {
    const cleanName = expenseName.trim();
    const amount = Number(amountInput);
      if (cleanName.length === 0) {
      setFormError("Введите название расхода");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0){
      setFormError("Введите сумму больше нуля");
      return;
    }
      if (dateInput.trim().length === 0) {
      setFormError("Выберите дату");
      return;
    }
    const category = categories.find(product => product === categoryInput);
    if (category === undefined){
      setFormError("Выберите допустимую категорию");
      return;
    }
    setExpenses(previousExpenses => {
      if (editingId !== null){
        return previousExpenses.map(expense => {
          if (expense.id === editingId){
            return {
              ...expense,
              name: cleanName,
              summary: amount,
              category: category,
              data: dateInput,
            };
          }

          return expense
        });
      }

      const nextId =
    Math.max(0, ...previousExpenses.map(expense => expense.id)) + 1;
      const newExpense: Expense = {id: nextId, name:cleanName, summary: amount, category: category, data: dateInput };
      return [...previousExpenses, newExpense];
    });
     resetForm();
     
  }

  function resetForm(): void{
    setEditingId(null);
    setExpenseName("");
    setAmountInput("");
    setDateInput("");
    setCategoryInput("Продукты");
     setFormError("");
  }
  
  function handleDeleteExpense(expenseId: number): void{
   setExpenses(preExpenses => {
    const expense = preExpenses.filter(expen => expen.id !== expenseId);
    return expense;
   })
   if (expenseId === editingId){
    resetForm();
   }
   
  }
  const  isDateRangeInvalid = dateFrom !== "" && dateTo !=="" && dateFrom >dateTo;

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses])
  return (
    <main className="app">
      <h1>Учёт расходов</h1>
      <ExpenseSummary total={totalExpenses}/>
      <div className="expense-layout">
      <div className="expense-side">
        <form onSubmit={event => {event.preventDefault();
        handleAddExpense();
       }} className="expense-form">
        <h2>{editingId !== null ? "Редактирование расхода" : "Новый расход"}</h2>
      <label> Название расхода: 
      <input type="text" value={expenseName} onChange={event => setExpenseName(event.currentTarget.value)}/></label>
      <label>Сумма: 
      <input type="number" value={amountInput} step="0.01" onChange={event => setAmountInput(event.currentTarget.value)}/></label>
      <label>Дата
        <input type="date" value={dateInput} onChange={event => setDateInput(event.currentTarget.value)} />
      </label>
      <label>Категория
      <select value={categoryInput} onChange={event => setCategoryInput(event.currentTarget.value)}>
        <option value="Продукты">Продукты</option>
        <option value="Транспорт">Транспорт</option>
        <option value="Развлечение">Развлечение</option>
        <option value="Другое">Другое</option>
      </select>
      </label>
      <p role="alert">{formError}</p>
      <button type="submit">{editingId !== null ? "Сохранить изменения" : "Добавить расход"}</button>
      {editingId !== null ? (<button type="button" onClick={resetForm}>Отменить</button>) : null}
      
      </form>
      <section className="filters-panel" aria-labelledby="filters-heading">
      <h2 id="filters-heading">Фильтры расходов</h2>
      <label>Фильтр по категории
      <select value={categoryFilter} onChange={event => setCategoryFilter(event.currentTarget.value)}>
        <option value="all">Все</option>
        {categories.map(category => (
        <option key={category} value={category}>
        {category}
  </option>
))}
        </select>
        </label>
        <p>По выбранным фильтрам: {visibleTotal.toLocaleString("ru-RU")} ₽</p>
        <label> С даты
          <input type="date" value={dateFrom} onChange={event => setDateFrom(event.currentTarget.value)}/> 
        </label>
        <label> По дату
          <input type="date" value={dateTo} onChange={event => setDateTo(event.currentTarget.value)}/> 
        </label>
        <p role="alert">{isDateRangeInvalid ? "Начальная дата не должна быть позже конечной" : null}</p>
      </section>
      </div>
      <section className="expense-result">
        <h2>Расходы</h2>
      {visibleExpenses.length === 0 ? <p>По выбранным фильтрам расходов нет</p> :
     <ul className="expense-list">
      
      {visibleExpenses.map(item => (
        <ExpenseItem key={item.id} expense={item} onDelete={handleDeleteExpense} onEdit={handleStartEdit}/>
      ))}
    </ul>
      }
      </section>
      </div>
    </main>
  )
}

export default App