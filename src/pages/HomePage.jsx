
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { getFoodItems } from '../services/foodService';
import FoodCard from '../components/FoodCard';

function HomePage() {
    const [featuredFoods, setFeaturedFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch available meals from Supabase
    useEffect(() => {
        let isMounted = true;

        const fetchFeaturedFoods = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await getFoodItems();

                if (isMounted) {
                    setFeaturedFoods(data.slice(0, 4));
                }
            } catch (err) {
                console.error('Error fetching featured meals:', err);

                if (isMounted) {
                    setError('Unable to load featured meals. Please try again later.');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchFeaturedFoods();

        return () => {
            isMounted = false;
        };
    }, []);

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

                            <a
                                href="#how-it-works"
                                className="flex items-center gap-3 border border-orange-500/70 hover:bg-orange-500/10 text-white px-7 py-4 rounded-lg font-semibold transition duration-300"
                            >
                                <span className="text-lg">▷</span>
                                How to Order
                            </a>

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
                    <div className="relative flex items-center justify-center min-h-[380px] sm:min-h-[450px] lg:min-h-[540px]">

                        {/* Background Glow */}
                        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-orange-500/20 blur-3xl"></div>

                        {/* Main Image Container */}
                        <div className="relative w-full max-w-[560px] aspect-square flex items-center justify-center overflow-hidden rounded-[2rem] border border-orange-400/20 bg-gradient-to-br from-[#21170b] via-[#171008] to-[#090700] shadow-2xl shadow-orange-950/30">

                            {/* Decorative Circles */}
                            <div className="absolute w-[75%] aspect-square rounded-full border border-orange-400/10"></div>
                            <div className="absolute w-[60%] aspect-square rounded-full border border-orange-400/10"></div>
                            <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-orange-500/10 blur-xl"></div>

                            {/* Food Image */}
                            <img
                                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000"
                                alt="Delicious freshly prepared burger"
                                loading="eager"
                                fetchPriority="high"
                                className="relative z-10 w-[90%] max-h-[90%] object-contain drop-shadow-[0_30px_35px_rgba(0,0,0,0.65)] transition-transform duration-700 hover:scale-105"
                            />

                            {/* Top Right Badge */}
                            <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 flex items-center gap-2 rounded-full border border-orange-400/20 bg-[#090700]/80 px-3 py-2 shadow-lg backdrop-blur-md">
                                <span className="text-orange-400">✦</span>
                                <span className="text-xs sm:text-sm font-semibold text-white">
                                    Fresh & Delicious
                                </span>
                            </div>

                            {/* Bottom Left Food Card */}
                            <div className="absolute bottom-5 left-4 sm:bottom-7 sm:left-7 z-20 rounded-2xl border border-white/10 bg-[#17130c]/90 p-3 sm:p-4 shadow-xl backdrop-blur-md">
                                <p className="text-white font-bold text-sm sm:text-base">
                                    Made with love
                                </p>

                                <p className="text-orange-400 text-sm mt-1 tracking-wider">
                                    ★★★★★
                                </p>

                                <p className="text-gray-400 text-xs sm:text-sm mt-1">
                                    Delicious in every bite
                                </p>
                            </div>

                        </div>

                        {/* Decorative Floating Element */}
                        <div className="absolute -bottom-2 right-3 sm:right-8 lg:right-0 z-20 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-4 border-[#090700] bg-orange-500 text-3xl shadow-xl shadow-orange-500/30">
                            🍔
                        </div>

                    </div>


                </div>
            </section>

            {/* Featured Meals Section */}
<section className="bg-[#090700] text-white py-16 px-6 md:px-10">                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-10">
                        <p className="inline-flex items-center gap-3 text-orange-400 font-bold uppercase tracking-[0.25em] text-base sm:text-lg italic">
    <span className="text-orange-500 text-2xl">❧</span>
    <span className="drop-shadow-[0_0_10px_rgba(249,115,22,0.35)]">
        Explore Our Menu
    </span>
    <span className="text-orange-500 text-2xl scale-x-[-1]">❧</span>
</p>

                        <h2 className="text-3xl md:text-4xl font-bold mt-3 text-white">
                            Our Featured Meals
                        </h2>
                        <p className="text-gray-400 mt-3">
                            Discover delicious meals prepared just for you.
                        </p>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <p className="text-center py-10 text-gray-400">                            Loading delicious meals...
                        </p>
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <p className="text-center py-10 text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Empty State */}
                    {!loading && !error && featuredFoods.length === 0 && (
                        <p className="text-center py-10 text-gray-400">
                            No meals are currently available.
                        </p>
                    )}

                    {/* Food Cards */}
                    {!loading && !error && featuredFoods.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredFoods.map((food, index) => (
                                <FoodCard
                                    key={food.id}
                                    food={food}
                                    index={index}
                                />
                            ))}
                        </div>
                    )}

                    {/* View Full Menu */}
                    <div className="text-center mt-12">
                        <Link
                            to="/menu"
                            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition"
                        >
                            View Full Menu →
                        </Link>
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
