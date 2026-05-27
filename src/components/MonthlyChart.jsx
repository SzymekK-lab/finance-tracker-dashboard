import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts"

const MonthlyChart = ({ transactions }) => {
    const monthlyData = [
        {
            month: "May",
            income: transactions
                .filter((t) => t.type === "income")
                .reduce(
                    (acc, t) => acc + Number(t.amount),
                    0
                ),

            expenses: transactions
                .filter((t) => t.type === "expense")
                .reduce(
                    (acc, t) => acc + Number(t.amount),
                    0
                ),
        },
    ]

    return (
        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl h-[400px] shadow-md transition">
            <h2 className="text-2xl font-bold mb-6">
                Monthly Overview
            </h2>

            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={monthlyData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />

                    <Bar
                        dataKey="income"
                        fill="#22c55e"
                    />

                    <Bar
                        dataKey="expenses"
                        fill="#ef4444"
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default MonthlyChart