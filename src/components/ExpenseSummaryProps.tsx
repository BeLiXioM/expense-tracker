type ExpenseSummaryProps = {
    total: number;
}

export function ExpenseSummary(props: ExpenseSummaryProps){
 return (
    <p>Всего расходов: {props.total} ₽</p>
 )
} 