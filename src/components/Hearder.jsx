export const Header = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-5">
                    <div className="text-2xl font-bold text-teal-700">#VANLIFE</div>
                    <nav className="space-x-8">
                        <a href="#" className="text-gray-700 hover:text-teal-600 font-medium">About</a>
                        <a href="vans.html" className="text-gray-700 hover:text-teal-600 font-medium">Vans</a>
                    </nav>
                </div>
            </div>
        </header>
    )
}