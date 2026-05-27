const StatCard = ({ title, amount, color }) => {
    return (
        <div className="bg-white dark:bg-[#1e293b] p-6 rounded-2xl hover:scale-[1.02] hover:-translate-y-1 transition duration-300 shadow-md">
            <h3 className="text-gray-500 dark:text-gray-400 mb-2">
                {title}
            </h3>

            <p className={`text-3xl font-bold ${color}`}>
                {amount}
            </p>
        </div>
    )
}

export default StatCard