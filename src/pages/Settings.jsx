import { useContext } from "react"

import { ThemeContext } from "../context/ThemeContext"
import { TransactionContext } from "../context/TransactionContext"
import { CurrencyContext } from "../context/CurrencyContext"

const Settings = () => {
    const { theme, toggleTheme } =
        useContext(ThemeContext)

    const { currency, setCurrency } =
        useContext(CurrencyContext)

    const { transactions } =
        useContext(TransactionContext)

    const clearData = () => {
        localStorage.removeItem("transactions")
        window.location.reload()
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Settings
            </h1>

            <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl max-w-2xl shadow-md transition">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Theme
                        </h2>

                        <p className="text-gray-500 dark:text-gray-400">
                            Current: {theme}
                        </p>
                    </div>

                    <button
                        onClick={toggleTheme}
                        className="bg-green-500 hover:bg-green-600 transition px-5 py-3 rounded-xl text-white"
                    >
                        Toggle Theme
                    </button>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h2 className="text-xl font-semibold mb-2">
                        Transactions
                    </h2>

                    <p className="text-gray-500 dark:text-gray-400 mb-4">
                        Total transactions:
                        {" "}
                        {transactions.length}
                    </p>

                    <button
                        onClick={clearData}
                        className="bg-red-500 hover:bg-red-600 transition px-5 py-3 rounded-xl text-white"
                    >
                        Clear All Data
                    </button>
                </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mb-6">
                <h2 className="text-xl font-semibold mb-2">
                    Currency
                </h2>

                <p className="text-gray-500 dark:text-gray-400 mb-4">
                    Current currency: {currency}
                </p>

                <select
                    value={currency}
                    onChange={(e) =>
                        setCurrency(e.target.value)
                    }
                    className="bg-gray-100 dark:bg-[#0f172a] border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 outline-none"
                >
                    <option value="USD">
                        USD ($)
                    </option>

                    <option value="PLN">
                        PLN (zł)
                    </option>

                    <option value="EUR">
                        EUR (€)
                    </option>

                    <option value="GBP">
                        GBP (£)
                    </option>
                </select>
            </div>

        </div>
    )
}

export default Settings