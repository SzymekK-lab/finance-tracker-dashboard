import { createContext } from "react"

import useLocalStorage from "../hooks/useLocalStorage"

export const CurrencyContext =
    createContext()

export const CurrencyProvider = ({
                                     children,
                                 }) => {
    const [currency, setCurrency] =
        useLocalStorage("currency", "USD")

    return (
        <CurrencyContext.Provider
            value={{
                currency,
                setCurrency,
            }}
        >
            {children}
        </CurrencyContext.Provider>
    )
}