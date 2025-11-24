import { Link, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export const Header = () => {
    const { cartItems, toggleCart, isCartOpen, removeFromCart } = useCart();

    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("q") || "");

    const { user, logout } = useAuth();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        setQuery(searchParams.get("q") || "");
    }, [searchParams]);

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim() === "") {
            searchParams.delete("q");
        } else {
            searchParams.set("q", value.trim());
        }
        setSearchParams(searchParams);
    };

    const total = cartItems.reduce(
        (sum, item) =>
            sum + parseInt(item.price.replace(/\s/g, "")) * item.count,
        0
    );

    return (
        <>
            <header className="fixed top-0 left-0 right-0 bg-[#009746] text-white h-[70px] shadow-lg z-50">
                <div className="container mx-auto px-4 sm:px-8 lg:px-16 h-full flex justify-between items-center">
                    <div className="flex items-center gap-4 sm:gap-8">
                        <Link
                            to="/burgers"
                            className="text-2xl sm:text-3xl font-bold tracking-tight"
                        >
                            BAHANDI
                        </Link>

                        <input
                            type="text"
                            value={query}
                            onChange={handleSearch}
                            placeholder="Поиск..."
                            className="hidden md:block w-48 lg:w-64 px-4 py-2 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/10 backdrop-blur-sm transition"
                        />
                    </div>

                    <nav className="hidden lg:flex items-center gap-6 text-lg">
                        <Link to="/burgers" className="hover:underline">
                            Бургеры
                        </Link>
                        <Link to="/drinks" className="hover:underline">
                            Напитки
                        </Link>
                        <Link to="/combos" className="hover:underline">
                            Комбо
                        </Link>

                        <button
                            onClick={toggleCart}
                            className="relative bg-[#E35A1B] hover:bg-[#c94e19] px-6 py-2.5 rounded-xl font-medium transition transform hover:scale-105"
                        >
                            Корзина
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-white text-[#009746] text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                                    {cartItems.length}
                                </span>
                            )}
                        </button>

                        <div className="flex items-center gap-4">
                            {user ? (
                                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                                    <span className="text-sm font-medium">
                                        {user.email}
                                    </span>
                                    <button
                                        onClick={logout}
                                        className="text-red-300 hover:text-red-100 font-medium"
                                    >
                                        Выйти
                                    </button>
                                </div>
                            ) : (
                                <div className="flex gap-3">
                                    <Link
                                        to="/login"
                                        className="px-5 py-2 bg-white/20 hover:bg-white/30 rounded-lg backdrop-blur-sm transition"
                                    >
                                        Войти
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="px-5 py-2 bg-white text-[#009746] font-bold rounded-lg hover:bg-gray-100 transition"
                                    >
                                        Регистрация
                                    </Link>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Мобильная версия: бургер-меню + корзина */}
                    <div className="flex lg:hidden items-center gap-4">
                        <button
                            onClick={toggleCart}
                            className="relative bg-[#E35A1B] hover:bg-[#c94e19] p-3 rounded-xl transition transform hover:scale-110"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                            </svg>
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-white text-[#009746] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-md">
                                    {cartItems.length}
                                </span>
                            )}
                        </button>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg hover:bg-white/10 transition"
                        >
                            <svg
                                className="w-8 h-8"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={
                                        mobileMenuOpen
                                            ? "M6 18L18 6M6 6l12 12"
                                            : "M4 6h16M4 12h16M4 18h16"
                                    }
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            {mobileMenuOpen && (
                <div className="fixed inset-x-0 top-[70px] bg-[#009746] text-white z-40 shadow-2xl lg:hidden">
                    <div className="container mx-auto px-4 py-6 space-y-6">
                        <input
                            type="text"
                            value={query}
                            onChange={handleSearch}
                            placeholder="Поиск по меню..."
                            className="w-full px-4 py-3 text-black rounded-lg bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                        />

                        <nav className="flex flex-col space-y-4 text-xl">
                            <Link
                                to="/burgers"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:underline"
                            >
                                Бургеры
                            </Link>
                            <Link
                                to="/drinks"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:underline"
                            >
                                Напитки
                            </Link>
                            <Link
                                to="/combos"
                                onClick={() => setMobileMenuOpen(false)}
                                className="hover:underline"
                            >
                                Комбо
                            </Link>
                        </nav>

                        {/* Авторизация в мобильном меню */}
                        <div className="border-t border-white/20 pt-6">
                            {user ? (
                                <div className="flex flex-col gap-4">
                                    <span className="text-lg">
                                        {user.email}
                                    </span>
                                    <button
                                        onClick={logout}
                                        className="text-red-300 text-left text-lg"
                                    >
                                        Выйти
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-4">
                                    <Link
                                        to="/login"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-6 py-3 bg-white/20 rounded-lg text-center"
                                    >
                                        Войти
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="px-6 py-3 bg-white text-[#009746] font-bold rounded-lg text-center"
                                    >
                                        Регистрация
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {isCartOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="bg-gradient-to-right from-[#009746] to-[#00b357] p-6">
                            <h2 className="text-2xl font-bold text-center">
                                Ваша корзина
                            </h2>
                        </div>

                        <div className="p-6 max-h-96 overflow-y-auto">
                            {cartItems.length === 0 ? (
                                <div className="text-center py-10">
                                    <p className="text-gray-500 mb-6">
                                        Корзина пуста
                                    </p>
                                    <button
                                        onClick={toggleCart}
                                        className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition"
                                    >
                                        Закрыть
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cartItems.map((item, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center gap-4 pb-4 border-b last:border-0"
                                        >
                                            <img
                                                src={item.img}
                                                alt={item.name}
                                                className="w-16 h-16 rounded-lg object-cover shadow"
                                            />
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-gray-800">
                                                    {item.name}
                                                </h4>
                                                <p className="text-sm text-gray-600">
                                                    {item.count} × {item.price}{" "}
                                                    ₸
                                                </p>
                                            </div>
                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.name)
                                                }
                                                className="text-red-500 hover:text-red-700 text-xl font-bold"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <>
                                <div className="px-6 py-4 bg-gray-50 border-t">
                                    <div className="flex justify-between text-xl font-bold text-gray-800">
                                        <span>Итого:</span>
                                        <span>{total.toLocaleString()} ₸</span>
                                    </div>
                                </div>

                                <div className="p-6 flex gap-4">
                                    <button
                                        onClick={toggleCart}
                                        className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition font-medium"
                                    >
                                        Закрыть
                                    </button>
                                    <button className="flex-1 py-3 bg-[#009746] text-white rounded-xl hover:bg-green-700 transition font-bold shadow-lg">
                                        Оформить заказ
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};
