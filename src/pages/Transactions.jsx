import { useContext, useState } from "react"
import { toast } from "react-toastify"
import { TransactionContext } from "../context/TransactionContext"
import formatCurrency from "../utils/formatCurrency"
import formatDate from "../utils/formatDate"
import { CurrencyContext } from "../context/CurrencyContext"

const Transactions = () => {
    const { transactions, deleteTransaction } =
        useContext(TransactionContext)

    const { currency } =
        useContext(CurrencyContext)

    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState("all")

    const filteredTransactions = transactions.filter(
        (transaction) => {
            const matchesSearch = transaction.title
                .toLowerCase()
                .includes(search.toLowerCase())

            const matchesFilter =
                filter === "all"
                    ? true
                    : transaction.type === filter

            return matchesSearch && matchesFilter
        }
    )

    return (
        <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <h1 className="text-3xl font-bold">
                    Transactions
                </h1>

                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        className="bg-gray-100 dark:bg-[#1e293b] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition"
                    />

                    <select
                        value={filter}
                        onChange={(e) =>
                            setFilter(e.target.value)
                        }
                        className="bg-gray-100 dark:bg-[#1e293b] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition"
                    >
                        <option value="all">
                            All
                        </option>

                        <option value="income">
                            Income
                        </option>

                        <option value="expense">
                            Expense
                        </option>
                    </select>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1e293b] rounded-2xl overflow-hidden shadow-md">
                {filteredTransactions.length === 0 && (
                    <div className="p-10 text-center text-gray-400">
                        No transactions found.
                    </div>
                )}

                {filteredTransactions.length > 0 && (
                    <table className="w-full">
                        <thead className="bg-gray-200 dark:bg-[#0f172a] text-left">
                        <tr>
                            <th className="p-4">Title</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Date</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Action</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredTransactions.map(
                            (transaction) => (
                                <tr
                                    key={transaction.id}
                                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-[#334155] transition"
                                >
                                    <td className="p-4">
                                        {transaction.title}
                                    </td>

                                    <td className="p-4">
                                        {transaction.category}
                                    </td>

                                    <td className="p-4">
                                        {formatDate(transaction.date)}
                                    </td>

                                    <td
                                        className={`p-4 font-semibold ${
                                            transaction.type ===
                                            "income"
                                                ? "text-green-400"
                                                : "text-red-400"
                                        }`}
                                    >
                                        {transaction.type === "income"
                                            ? "+"
                                            : "-"}
                                        {formatCurrency(transaction.amount,
                                        currency)}
                                    </td>

                                    <td className="p-4">
                                        <button
                                            onClick={() =>{
                                                const confirmed = window.confirm(
                                                "Delete this transaction?"
                                                )

                                                if (confirmed) {
                                                deleteTransaction(transaction.id)

                                                toast.error("Transaction deleted!")
                                            }
                                            }}
                                            className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-lg text-white"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )
                        )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Transactions