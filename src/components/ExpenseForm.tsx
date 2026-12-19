import type { ExpenseCategory } from "../types"

type ExpenseFormProps = {
    expenseName: string;
    amountInput: string;
    dateInput: string;
    categoryInput: string;
    onNameChange(value: string): void;
    onAmountChange(value: string): void;
    onDateChange(value: string): void;
    onCategoryChange(value: string): void;
    categories: ExpenseCategory[];
    editingId: number | null;
    formError: string;
    onSubmit(): void;
    onCancel(): void; 
}

export function ExpenseForm(props: ExpenseFormProps) {
  return (
    <form className="expense-form" onSubmit={event => {event.preventDefault(); props.onSubmit()}}>
    <h2>{props.editingId !== null ? "Редактирование расхода" : "Новый расход"}</h2>
    <label> Название расхода
      <input type="text" value={props.expenseName} onChange={event => props.onNameChange(event.currentTarget.value)}/>
    </label>
    <label> Сумма
      <input type="number" step="0.01" value={props.amountInput} onChange={event => props.onAmountChange(event.currentTarget.value)}/>
    </label>
    <label> Дата
      <input type="date" value={props.dateInput} onChange={event => props.onDateChange(event.currentTarget.value)}/>
    </label>
    <label>Категория
    <select value={props.categoryInput} onChange={event => props.onCategoryChange(event.currentTarget.value)}>
        {props.categories.map(category => (
        <option key={category} value={category}>
        {category}
        </option>
        ))}
    </select>
    </label>
    <p role="alert">{props.formError}</p>
    <button type="submit">{props.editingId !== null? "Сохранить изменения" : "Добавить расход"}</button>
    {props.editingId !== null ? (
     <button type="button" onClick={props.onCancel}>
    Отменить
    </button>
    ) : null}
    </form>
  );
}