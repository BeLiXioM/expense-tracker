import type { Expense } from "../types";

type ExpenseItemProps = {
    expense: Expense;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
};

export function ExpenseItem(props: ExpenseItemProps){
    return (
        <li>
            {props.expense.name},
            {props.expense.summary} ₽,
            {props.expense.category},
            {props.expense.data},
            <button type="button" onClick={() => props.onDelete(props.expense.id)}>Удалить</button>
            <button type="button" onClick={() => props.onEdit(props.expense.id)}>Редактировать</button>
        </li>
    );
}