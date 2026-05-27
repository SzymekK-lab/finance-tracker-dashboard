import {
    PieChart,
    Pie,
    Tooltip,
    Cell,
    ResponsiveContainer,
} from "recharts"

const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#ef4444",
    "#f59e0b",
    "#8b5cf6",
]

const ExpenseChart = ({ transactions }) => {
    const expenses = transactions.filter(
        (t) => t.type === "expense"
    )

    const categoryMap = {}

    expenses.forEach((transaction) => {
        if (categoryMap[transaction.category]) {
            categoryMap[transaction.category] += Number(
                transaction.amount
            )
        } else {
            categoryMap[transaction.category] = Number(
                transaction.amount
            )
        }
    })

    const data = Object.entries(categoryMap).map(
        ([category, amount]) => ({
            name: category,
            value: amount,
        })
    )

    return (
        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl h-[400px] shadow-md transition">
            <h2 className="text-2xl font-bold mb-6">
                Expense Analytics
            </h2>

            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        outerRadius={120}
                        label
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={
                                    COLORS[index % COLORS.length]
                                }
                            />
                        ))}
                    </Pie>

                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export default ExpenseChart