import { useState } from "react"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

const MainLayout = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false)

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
    }

    return (
        <div className="flex min-h-screen bg-gray-100 text-black dark:bg-[#0f172a] dark:text-white transition-colors duration-300">
            <Sidebar isOpen={isOpen} />

            <div className="flex-1 w-full">
                <Navbar toggleSidebar={toggleSidebar} />

                <main className="p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default MainLayout