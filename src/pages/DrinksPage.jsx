import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import axios from "axios";
import { ProductCard } from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";

const DrinksPage = () => {
    const [drinks, setDrinks] = useState([]);
    const [filteredDrinks, setFilteredDrinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get("q")?.trim().toLowerCase() || "";

    useEffect(() => {
        const fetchDrinks = async () => {
            try {
                const response = await axios.get(
                    "https://1c652a22108480ea.mokky.dev/drinks"
                );
                setDrinks(response.data);
                setFilteredDrinks(response.data);
            } catch (err) {
                setError("Не удалось загрузить данные");
            } finally {
                setLoading(false);
            }
        };
        fetchDrinks();
    }, []);

    useEffect(() => {
        if (!searchQuery) {
            setFilteredDrinks(drinks);
        } else {
            const filtered = drinks.filter((drink) =>
                drink.name.toLowerCase().includes(searchQuery)
            );
            setFilteredDrinks(filtered);
        }
    }, [searchQuery, drinks]);

    if (loading)
        return <p className="text-center mt-10 text-gray-500">Загрузка...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 sm:px-8 lg:px-16 py-8 mt-16">
                <h1 className="text-3xl font-bold text-[#009746] mb-8">
                    Напитки
                </h1>

                {filteredDrinks.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg col-span-full">
                        {searchQuery
                            ? `Ничего не найдено по запросу "${searchQuery}"`
                            : "Список пуст"}
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredDrinks.map((drink, index) => (
                            <ProductCard
                                key={index}
                                id={index}
                                name={drink.name}
                                price={drink.price}
                                img={drink.img}
                                category="drinks"
                            />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default DrinksPage;
