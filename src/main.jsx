import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { TransactionProvider } from "./context/TransactionContext"
import { ThemeProvider } from "./context/ThemeContext"
import { CurrencyProvider } from "./context/CurrencyContext"

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <CurrencyProvider>
        <ThemeProvider>
            <TransactionProvider>
                <App />
                <ToastContainer
                    position="top-right"
                    autoClose={2500}
                    theme="dark"
                />
            </TransactionProvider>
        </ThemeProvider>
        </CurrencyProvider>
    </React.StrictMode>
)