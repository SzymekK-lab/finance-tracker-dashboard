import { useContext, useState } from "react"
import { toast } from "react-toastify"
import { TransactionContext } from "../context/TransactionContext"

const AddTransaction = () => {
    const { addTransaction } =
        useContext(TransactionContext)

    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState("")
    const [type, setType] = useState("expense")

    const handleSubmit = (e) => {
        e.preventDefault()

        const newTransaction = {
            title,
            amount,
            category,
            type,
        }

        addTransaction(newTransaction)
        toast.success("Transaction added!")
        setTitle("")
        setAmount("")
        setCategory("")
        setType("expense")
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Add Transaction
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-[#1e293b] p-8 rounded-2xl max-w-2xl shadow-md transition"
            >
                <div className="mb-5">
                    <label className="block mb-2 text-gray-600 dark:text-gray-300">
                        Title
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        placeholder="Transaction title"
                        className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-green-400 transition"
                    />
                </div>

                <div className="mb-5">
                    <label className="block mb-2 text-gray-600 dark:text-gray-300">
                        Amount
                    </label>

                    <input
                        type="number"
                        value={amount}
                        onChange={(e) =>
                            setAmount(e.target.value)
                        }
                        placeholder="Amount"
                        className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-green-400 transition"
                    />
                </div>

                <div className="mb-5">
                    <label className="block mb-2 text-gray-600 dark:text-gray-300">
                        Category
                    </label>

                    <input
                        type="text"
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        placeholder="Category"
                        className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-green-400 transition"
                    />
                </div>

                <div className="mb-8">
                    <label className="block mb-2 text-gray-600 dark:text-gray-300">
                        Type
                    </label>

                    <select
                        value={type}
                        onChange={(e) =>
                            setType(e.target.value)
                        }
                        className="w-full bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 rounded-xl p-4 outline-none focus:border-green-400 transition"
                    >
                        <option value="expense">
                            Expense
                        </option>

                        <option value="income">
                            Income
                        </option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-600 transition px-6 py-4 rounded-xl font-semibold text-white"
                >
                    Add Transaction
                </button>
            </form>
        </div>
    )
}

export default AddTransaction