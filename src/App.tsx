import { useState } from 'react';
import './App.css'
import type { Expense, ExpenseCategory } from './types'


function App() {
  const [expenses, setExpenses] = useState<Expense[]> ([
    {id: 1, name: "Апельсин", summary: 900, category: "Продукты", data: "2026-11-12"},
    {id: 2, name: "Морковь", summary: 400, category: "Продукты", data: "2026-11-12"}
  ]); 
  const [expenseName, setExpenseName] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [dateInput, setDateInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Продукты");
  const [formError, setFormError] = useState("");
  const categories: ExpenseCategory[] = ["Продукты","Транспорт", "Развлечение", "Другое"];
  const totalExpenses = expenses.reduce((total, item) => {
    return total + item.summary;
  }, 0)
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
      const nextId =
  Math.max(0, ...previousExpenses.map(expense => expense.id)) + 1;
      const newExpense: Expense = {id: nextId, name:cleanName, summary: amount, category: category, data: dateInput };
      return [...previousExpenses, newExpense];
    });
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
   
  }
  
  return (
    <>
      <h1>Учёт расходов</h1>
      <p>Всего расходов: {totalExpenses} ₽</p>
      <form onSubmit={event => {event.preventDefault();
        handleAddExpense();
       }}>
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
      <button type="submit">Добавить расход</button>
      </form>
      <p role="alert">{formError}</p>
      {expenses.length === 0 ? <p>Расходов пока нет</p> :
     <ul>
      
      {expenses.map((expense) => (
        <li key={expense.id}>
        <button type="button" onClick={() => handleDeleteExpense(expense.id)}>Удалить</button>
        {expense.name}, {expense.summary} ₽, {expense.category}, {expense.data}
        </li>
      ))}
    </ul>
      }
    </>
  )
}

export default App
