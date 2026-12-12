
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <main className="min-h-screen bg-[#090700] text-white">

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 pb-16">

                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-4 min-h-[520px]">

                    {/* Left Content */}
                    <div className="relative z-10">

                        <p className="text-orange-400 font-semibold tracking-widest uppercase text-sm mb-6">
                            Welcome to Foodie
                        </p>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.15]">
                            Be the quickest
                            <br />
                            in your food
                            <br />
                            <span className="relative inline-block text-orange-500">
                                delivery.
                                <span className="absolute left-0 -bottom-2 w-full h-1 bg-orange-500 rounded-full -rotate-2"></span>
                            </span>
                        </h1>

                        <p className="text-gray-300 text-base md:text-lg leading-8 max-w-md mt-8">
                            Satisfy your cravings with delicious meals.
                            Discover your favourite dishes and enjoy
                            convenient food ordering with Foodie.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4 mt-9">

                            <Link
                                to="/menu"
                                className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-7 py-4 rounded-lg font-semibold transition duration-300 shadow-lg shadow-orange-500/20"
                            >
                                <span className="text-lg">⌕</span>
                                Find Food
                            </Link>

                            <Link
                                to="/menu"
                                className="flex items-center gap-3 border border-orange-500/70 hover:bg-orange-500/10 text-white px-7 py-4 rounded-lg font-semibold transition duration-300"
                            >
                                <span className="text-lg">▷</span>
                                How to Order
                            </Link>

                        </div>

                        {/* Customer Indicator */}
                        <div className="flex items-center gap-4 mt-10">
                            <div className="flex -space-x-3">
                                <span className="w-9 h-9 rounded-full bg-orange-400 border-2 border-[#090700] flex items-center justify-center">😊</span>
                                <span className="w-9 h-9 rounded-full bg-yellow-500 border-2 border-[#090700] flex items-center justify-center">🙂</span>
                                <span className="w-9 h-9 rounded-full bg-red-400 border-2 border-[#090700] flex items-center justify-center">😋</span>
                                <span className="w-9 h-9 rounded-full bg-gray-700 border-2 border-[#090700] flex items-center justify-center text-xs font-bold">+</span>
                            </div>

                            <p className="text-gray-300 text-sm">
                                Delicious meals for everyone
                            </p>
                        </div>

                    </div>

                    {/* Right Food Image */}
                    <div className="relative flex items-center justify-center min-h-[350px] lg:min-h-[500px]">

                        {/* Orange Background Glow */}
                        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-orange-500/10 rounded-full blur-3xl"></div>

                        <img
                            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000"
                            alt="Delicious burger"
                            className="relative z-10 w-full max-w-[580px] max-h-[480px] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)]"
                        />

                        {/* Floating Foodie Card */}
                        <div className="absolute bottom-5 left-2 md:left-8 z-20 bg-[#17130c] border border-white/10 rounded-xl p-4 shadow-xl">
                            <p className="font-bold text-sm">
                                Made with love
                            </p>
                            <p className="text-orange-400 text-sm mt-1">
                                ★★★★★
                            </p>
                            <p className="text-gray-400 text-xs mt-1">
                                Delicious every time
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            {/* Benefits Section */}
            <section
                id="how-it-works"
                className="border-t border-white/15 max-w-7xl mx-auto px-6 md:px-10"
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 md:py-16">

                    <div className="flex items-center justify-center gap-4">
                        <span className="text-orange-500 text-4xl">🛵</span>
                        <h3 className="text-lg md:text-xl font-semibold">
                            Fastest Delivery
                        </h3>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                        <span className="text-orange-500 text-4xl">🍔</span>
                        <h3 className="text-lg md:text-xl font-semibold">
                            Best Quality Food
                        </h3>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                        <span className="text-orange-500 text-4xl">🍽️</span>
                        <h3 className="text-lg md:text-xl font-semibold">
                            Enjoy Your Meal
                        </h3>
                    </div>

                </div>
            </section>

        </main>
    );
}

export default HomePage;
