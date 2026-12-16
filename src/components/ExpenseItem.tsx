import type { Expense } from "../types";

type ExpenseItemProps = {
    expense: Expense;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
};

export function ExpenseItem(props: ExpenseItemProps){
    return (
        <li className="expense-item">
            <div className="expense-header">
            <h3>{props.expense.name}</h3>
            <p className="expense-amount" >{props.expense.summary.toLocaleString("ru-RU")} ₽</p>
            </div>
            <div className="expense-meta">
            <span className="expense-category">{props.expense.category}</span>
            <span>{props.expense.data.split("-").reverse().join(".")}</span>
            </div>
            <div className="actions">
            <button type="button" onClick={() => props.onDelete(props.expense.id)} className="delete">Удалить</button>
            <button type="button" onClick={() => props.onEdit(props.expense.id)} className="edit">Редактировать</button>
            </div>
        </li>
    );
}