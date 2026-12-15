import type { Expense } from "../types";

type ExpenseItemProps = {
    expense: Expense;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
};

export function ExpenseItem(props: ExpenseItemProps){
    return (
        <li className="expense-item">
            {props.expense.name},
            {props.expense.summary} ₽,
            {props.expense.category},
            {props.expense.data},
            <div className="actions">
            <button type="button" onClick={() => props.onDelete(props.expense.id)} className="delete">Удалить</button>
            <button type="button" onClick={() => props.onEdit(props.expense.id)} className="edit">Редактировать</button>
            </div>
        </li>
    );
}