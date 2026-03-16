export const Reviews = () => {
    return (
        <>
            <div className="px-8 flex-1">

                <h2 className="text-2xl font-bold mb-4">
                    Your reviews <span className="text-sm font-normal">last <span className="underline">30 days</span></span>
                </h2> 

                <div className="flex items-center space-x-2 text-xl font-bold mb-6">
                    <span>5.0</span>
                    <span className="text-orange-500">★</span>
                    <span className="text-sm font-normal">overall rating</span>
                </div>

                {/* <!-- Ratings --> */}
                <div className="space-y-3 mb-8">

                    <div className="flex items-center space-x-4">
                        <span className="w-16 text-sm">5 stars</span>
                        <div className="flex-1 bg-gray-300 h-2 rounded">
                            <div className="bg-orange-500 h-2 rounded w-full"></div>
                        </div>
                        <span className="text-sm">100%</span>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="w-16 text-sm">4 stars</span>
                        <div className="flex-1 bg-gray-300 h-2 rounded"></div>
                        <span className="text-sm">0%</span>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="w-16 text-sm">3 stars</span>
                        <div className="flex-1 bg-gray-300 h-2 rounded"></div>
                        <span className="text-sm">0%</span>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="w-16 text-sm">2 stars</span>
                        <div className="flex-1 bg-gray-300 h-2 rounded"></div>
                        <span className="text-sm">0%</span>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="w-16 text-sm">1 star</span>
                        <div className="flex-1 bg-gray-300 h-2 rounded"></div>
                        <span className="text-sm">0%</span>
                    </div>

                </div>

                {/* <!-- Reviews --> */}
                <div className="space-y-8">

                    <div>
                        <div className="text-orange-500 mb-2">★★★★★</div>
                        <p className="font-semibold text-sm">Elliot December 1, 2022</p>
                        <p className="text-sm mt-2 text-gray-700">
                            The beach bum is such an awesome van! Comfortable trip,
                            very clean and the host was very helpful. Highly recommend!
                        </p>
                    </div>

                    <hr />

                    <div>
                        <div className="text-orange-500 mb-2">★★★★★</div>
                        <p className="font-semibold text-sm">Sandy November 23, 2022</p>
                        <p className="text-sm mt-2 text-gray-700">
                            This is our third time using the Modest Explorer and we love it!
                            Absolutely perfect experience.
                        </p>
                    </div>

                </div>

            </div>

            <footer className="bg-black text-white text-center py-4 text-sm">
                © 2022 #VANLIFE
            </footer>

        </>
    )
}