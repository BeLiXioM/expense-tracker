import { useState } from 'react';
import './App.css'
import type { Expense, ExpenseCategory } from './types'
import { ExpenseItem } from "./components/ExpenseItem";
import { ExpenseSummary } from './components/ExpenseSummaryProps';


function App() {
  const [expenses, setExpenses] = useState<Expense[]> ([
    {id: 1, name: "Апельсин", summary: 900, category: "Продукты", data: "2026-11-12"},
    {id: 2, name: "Морковь", summary: 400, category: "Продукты", data: "2026-11-12"}
  ]); 
  const [expenseName, setExpenseName] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [dateInput, setDateInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Продукты");
  const [formError, setFormError] = useState("");
  const categories: ExpenseCategory[] = ["Продукты","Транспорт", "Развлечение", "Другое"];
  const totalExpenses = expenses.reduce((total, item) => {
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
  
  return (
    <main className="app">
      <h1>Учёт расходов</h1>
      <ExpenseSummary total={totalExpenses}/>
      <form onSubmit={event => {event.preventDefault();
        handleAddExpense();
       }} className="expense-form">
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
      <button type="submit">{editingId !== null ? "Сохранить изменения" : "Добавить расход"}</button>
      {editingId !== null ? (<button type="button" onClick={resetForm}>Отменить</button>) : null}
      
      </form>
      <p role="alert">{formError}</p>
      {expenses.length === 0 ? <p>Расходов пока нет</p> :
     <ul>
      
      {expenses.map(item => (
        <ExpenseItem key={item.id} expense={item} onDelete={handleDeleteExpense} onEdit={handleStartEdit}/>
      ))}
    </ul>
      }
    </main>
  )
}

export default App
