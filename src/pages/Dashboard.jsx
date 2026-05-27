import { TransactionContext } from "../context/TransactionContext"
import StatCard from "../components/StatCard"
import ExpenseChart from "../components/ExpenseChart"
import MonthlyChart from "../components/MonthlyChart"
import formatCurrency from "../utils/formatCurrency"
import { useContext } from "react"
import { CurrencyContext } from "../context/CurrencyContext"

const Dashboard = () => {
    const { transactions } = useContext(TransactionContext)

    const { currency } =
        useContext(CurrencyContext)

    const income = transactions
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + Number(t.amount), 0)

    const expenses = transactions
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + Number(t.amount), 0)

    const balance = income - expenses

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Finance Dashboard
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Balance"
                    amount={formatCurrency(balance, currency)}
                    color="text-green-400"
                />

                <StatCard
                    title="Income"
                    amount={formatCurrency(income, currency)}
                    color="text-blue-400"
                />

                <StatCard
                    title="Expenses"
                    amount={formatCurrency(expenses, currency)}
                    color="text-red-400"
                />
            </div>

            <div className="mt-8">
                <ExpenseChart transactions={transactions} />
            </div>

            <div className="mt-8">
                <MonthlyChart transactions={transactions} />
            </div>

        </div>
    )
}

export default Dashboard