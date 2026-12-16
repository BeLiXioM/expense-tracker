type ExpenseSummaryProps = {
    total: number;
}

export function ExpenseSummary(props: ExpenseSummaryProps){
 return (
    <p className="expense-summary">Всего расходов: {props.total.toLocaleString("ru-RU")} ₽</p>
 )
} 