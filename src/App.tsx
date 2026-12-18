import { useState } from 'react';
import './App.css'
import type { Expense, ExpenseCategory } from './types'
import { ExpenseItem } from "./components/ExpenseItem";
import { ExpenseSummary } from './components/ExpenseSummaryProps';
import { useEffect } from 'react';
import { loadExpenses } from './storage/expensesStorage';
import { sortExpenses } from './utils/sortExpenses';
import type { SortOrder } from './types';
import { filterExpenses } from './utils/filterExpenses';
import { loadCategories } from "./storage/categoriesStorage";

function App() {
  const [expenses, setExpenses] = useState<Expense[]> (loadExpenses); 
  const [expenseName, setExpenseName] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [dateInput, setDateInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("Продукты");
  const [formError, setFormError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | "all">("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [categories, setCategories] = useState<ExpenseCategory[]>(loadCategories);  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState("");

  const handleToggleSort = () => {
  setSortOrder((prevOrder) => (prevOrder === "desc" ? "asc" : "desc"));
  };

  const handleToggleDateSort = () => {
    setSortOrder((prevOrder) => (prevOrder === "newest" ? "oldest" : "newest"))
  }

  const totalExpenses = expenses.reduce((total, item) => {
    return total + item.summary;
  }, 0)

  const visibleExpenses = filterExpenses(expenses, categoryFilter, dateFrom, dateTo);

const sortedExpenses = sortExpenses(visibleExpenses, sortOrder);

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

  function handleAddCategory(): void{
     const cleanCategoryName = newCategoryName.trim();

  if (!cleanCategoryName) {
    setCategoryError('Введите название категории');
    return;
  }
  if (cleanCategoryName.toLowerCase() === "all") {
  setCategoryError('Название "all" зарезервировано для фильтра');
  return;
}
  const hasCategory = categories.some(category => category.toLowerCase() === cleanCategoryName.toLowerCase());
  if (hasCategory){
    setCategoryError("Такая категория уже есть");
    return
  }
  setCategories(previousCategories => [
  ...previousCategories,
  cleanCategoryName,
  ]);
  setNewCategoryName("");
  setCategoryError("");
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

  function handleCategoryFilterChange(value: string): void{
    if (value === "all"){
     return setCategoryFilter(value);
    }
    const category = categories.find(category => category === value);
    if (category !== undefined){
      setCategoryFilter(category);
    }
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

  useEffect(() => {
  localStorage.setItem("expenseCategories", JSON.stringify(categories));
}, [categories]);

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
        {categories.map(category => (
        <option key={category} value={category}>
        {category}
        </option>
        ))}
      </select>
      </label>
      <p role="alert">{formError}</p>
      <button type="submit">{editingId !== null ? "Сохранить изменения" : "Добавить расход"}</button>
      {editingId !== null ? (<button type="button" onClick={resetForm}>Отменить</button>) : null}
      
      </form>
      <form className="expense-form" onSubmit={event => {event.preventDefault(); handleAddCategory()}}>       <h2>Новая категория</h2>
        <label> Название категории
        <input type="text" value={newCategoryName}
      onChange={event => setNewCategoryName(event.currentTarget.value)}
        />
        </label>
        <p role="alert">{categoryError}</p>
        <button type="submit">Добавить категорию</button>
  
        </form>
      <section className="filters-panel" aria-labelledby="filters-heading">
      <h2 id="filters-heading">Фильтры расходов</h2>
      <label>Фильтр по категории
      <select value={categoryFilter} onChange={event => handleCategoryFilterChange(event.currentTarget.value)}>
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
        <div className="expenses-bar">
        <h2>Расходы</h2>
        <button type="button" onClick={handleToggleSort}>{sortOrder === "asc" ? "Сначала дешевые" : "Сначала дорогие"}</button>
        <button type="button" onClick={handleToggleDateSort} >{sortOrder === "oldest" ? "Сначала старые" : "Сначала новые"}</button>
        </div>
      {visibleExpenses.length === 0 ? <p>По выбранным фильтрам расходов нет</p> :
     <ul className="expense-list">
      
      {sortedExpenses.map(item => (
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