import { createContext } from "react"

import { transactions as initialTransactions } from "../data/transactions"

import useLocalStorage from "../hooks/useLocalStorage"

export const TransactionContext =
    createContext()

export const TransactionProvider = ({
                                        children,
                                    }) => {
    const [transactions, setTransactions] =
        useLocalStorage(
            "transactions",
            initialTransactions
        )

    const addTransaction = (transaction) => {
        setTransactions((prev) => [
            {
                id: Date.now(),
                ...transaction,
                date: new Date()
                    .toISOString()
                    .split("T")[0],
            },
            ...prev,
        ])
    }

    const deleteTransaction = (id) => {
        setTransactions((prev) =>
            prev.filter(
                (transaction) =>
                    transaction.id !== id
            )
        )
    }

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                addTransaction,
                deleteTransaction,
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}