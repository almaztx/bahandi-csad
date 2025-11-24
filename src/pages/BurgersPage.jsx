import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import axios from "axios";
import { ProductCard } from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";

const BurgersPage = () => {
    const [burgers, setBurgers] = useState([]);
    const [filteredBurgers, setFilteredBurgers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get("q")?.trim().toLowerCase() || "";

    useEffect(() => {
        const fetchBurgers = async () => {
            try {
                const response = await axios.get(
                    "https://1c652a22108480ea.mokky.dev/burgers"
                );
                setBurgers(response.data);
                setFilteredBurgers(response.data);
            } catch (err) {
                setError("Не удалось загрузить данные");
            } finally {
                setLoading(false);
            }
        };
        fetchBurgers();
    }, []);

    useEffect(() => {
        if (!searchQuery) {
            setFilteredBurgers(burgers);
        } else {
            const filtered = burgers.filter((burger) =>
                burger.name.toLowerCase().includes(searchQuery)
            );
            setFilteredBurgers(filtered);
        }
    }, [searchQuery, burgers]);

    if (loading)
        return <p className="text-center mt-10 text-gray-500">Загрузка...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 sm:px-8 lg:px-16 py-8 mt-16">
                <h1 className="text-[#009746] text-3xl font-bold mb-8">
                    Бургеры
                </h1>

                {filteredBurgers.length === 0 ? (
                    <p className="text-center text-gray-500 text-lg col-span-full py-10">
                        {searchQuery
                            ? `Ничего не найдено по запросу "${searchQuery}"`
                            : "Список пуст"}
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredBurgers.map((burger, index) => (
                            <ProductCard
                                key={index}
                                id={index}
                                name={burger.name}
                                price={burger.price}
                                img={burger.img}
                                category="burgers"
                            />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default BurgersPage;
