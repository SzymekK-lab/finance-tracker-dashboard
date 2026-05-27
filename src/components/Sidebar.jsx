import { NavLink } from "react-router-dom"

import {
    FaChartPie,
    FaMoneyBillWave,
    FaPlusCircle,
    FaCog,
} from "react-icons/fa"

const Sidebar = ({ isOpen }) => {
    return (
        <aside
            className={`
        fixed md:static top-0 left-0 z-50
        h-screen w-64
        bg-white dark:bg-[#111827]
        border-r border-gray-200 dark:border-gray-800
        p-5
        transition-all duration-300

        ${
                isOpen
                    ? "translate-x-0"
                    : "-translate-x-full md:translate-x-0"
            }
      `}
        >
            <h1 className="text-2xl font-bold text-green-400 mb-10">
                FinanceTracker
            </h1>

            <nav className="flex flex-col gap-4">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-xl transition
            ${
                            isActive
                                ? "bg-green-500 text-white"
                                : "hover:bg-gray-200 dark:hover:bg-gray-800"
                        }`
                    }
                >
                    <FaChartPie />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/transactions"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-xl transition
            ${
                            isActive
                                ? "bg-green-500 text-white"
                                : "hover:bg-gray-200 dark:hover:bg-gray-800"
                        }`
                    }
                >
                    <FaMoneyBillWave />
                    Transactions
                </NavLink>

                <NavLink
                    to="/add"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-xl transition
            ${
                            isActive
                                ? "bg-green-500 text-white"
                                : "hover:bg-gray-200 dark:hover:bg-gray-800"
                        }`
                    }
                >
                    <FaPlusCircle />
                    Add Transaction
                </NavLink>

                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 p-3 rounded-xl transition
            ${
                            isActive
                                ? "bg-green-500 text-white"
                                : "hover:bg-gray-200 dark:hover:bg-gray-800"
                        }`
                    }
                >
                    <FaCog />
                    Settings
                </NavLink>
            </nav>
        </aside>
    )
}

export default Sidebar