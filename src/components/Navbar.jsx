import { useContext } from "react"

import {
    FaBars,
    FaMoon,
    FaSun,
} from "react-icons/fa"

import { ThemeContext } from "../context/ThemeContext"

const Navbar = ({ toggleSidebar }) => {
    const { theme, toggleTheme } =
        useContext(ThemeContext)

    return (
        <header className="h-20 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111827] flex items-center justify-between px-6 transition-colors duration-300">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden text-2xl"
                >
                    <FaBars />
                </button>

                <h2 className="text-xl font-semibold">
                    Dashboard
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleTheme}
                    className="bg-gray-200 dark:bg-[#1e293b] p-3 rounded-xl hover:bg-gray-300 dark:hover:bg-[#334155] transition"
                >
                    {theme === "dark" ? (
                        <FaSun />
                    ) : (
                        <FaMoon />
                    )}
                </button>

            </div>
        </header>
    )
}

export default Navbar