import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useCart } from "../context/CartContext";

import { useAuth } from "../context/AuthContext";

const DetailPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const category = location.pathname.split("/")[1]; // burgers | drinks | combo

    const [item, setItem] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");

    const { user } = useAuth();
    const navigate = useNavigate();

    const { addToCart } = useCart();

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const res = await axios.get(
                    `https://1c652a22108480ea.mokky.dev/${category}`
                );
                setItem(res.data[id]);
            } catch {
                console.error("Ошибка при загрузке товара");
            }
        };
        fetchItem();
    }, [id, category]);

    useEffect(() => {
        const fetchComments = async () => {
            const res = await axios.get(
                `https://1c652a22108480ea.mokky.dev/comments`
            );
            const productComments = res.data.filter(
                (c) => c.productId === Number(id) && c.category === category
            );
            setComments(productComments);
        };
        fetchComments();
    }, [id, category]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        if (!user) {
            navigate("/login", { state: { from: location.pathname } });
        }

        const commentData = {
            productId: Number(id),
            category,
            author: user.email,
            text: newComment,
            date: new Date().toISOString(),
        };

        await axios.post(
            `https://1c652a22108480ea.mokky.dev/comments`,
            commentData
        );
        setComments((prev) => [...prev, commentData]);
        setNewComment("");
    };

    if (!item) return <p className="text-center mt-10">Загрузка...</p>;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-4 sm:px-8 lg:px-16 py-8 mt-16">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        <div className="grid md:grid-cols-2">
                            <div className="relative">
                                <img
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-96 md:h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-top from-black/50 to-transparent"></div>
                            </div>

                            <div className="p-8 md:p-10 flex flex-col justify-between">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                                        {item.name}
                                    </h1>

                                    <div className="text-4xl md:text-5xl font-extrabold text-[#009746] mb-8">
                                        {item.price} ₸
                                    </div>
                                </div>

                                <button
                                    onClick={() => addToCart(item)}
                                    className="w-full bg-[#009746] hover:bg-[#007a3d] text-white font-bold text-lg py-5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-[1.02]"
                                >
                                    Добавить в корзину
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            Отзывы ({comments.length})
                        </h2>

                        <div className="space-y-5 mb-8">
                            {comments.length === 0 ? (
                                <p className="text-center text-gray-500 py-8 text-lg">
                                    Будьте первым, кто оставит отзыв
                                </p>
                            ) : (
                                comments.map((c, i) => (
                                    <div
                                        key={i}
                                        className="bg-gray-50 rounded-2xl p-5 border border-gray-200"
                                    >
                                        <p className="text-gray-800 leading-relaxed">
                                            {c.text}
                                        </p>
                                        <div className="mt-3 flex justify-between text-sm text-gray-500">
                                            <span className="font-medium">
                                                {c.author}
                                            </span>
                                            <span>
                                                {new Date(
                                                    c.date
                                                ).toLocaleDateString("ru-RU", {
                                                    day: "numeric",
                                                    month: "short",
                                                    hour: "numeric",
                                                    minute: "numeric",
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {user ? (
                            <form
                                onSubmit={handleAddComment}
                                className="border-t pt-6"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-[#009746] rounded-full flex items-center justify-center text-white font-bold">
                                        {user.email[0].toUpperCase()}
                                    </div>
                                    <span className="font-medium text-gray-700">
                                        {user.email}
                                    </span>
                                </div>
                                <textarea
                                    value={newComment}
                                    onChange={(e) =>
                                        setNewComment(e.target.value)
                                    }
                                    placeholder="Поделитесь впечатлениями..."
                                    rows="3"
                                    className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#009746]/30 focus:border-[#009746] resize-none"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="mt-4 bg-[#009746] hover:bg-[#007a3d] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg"
                                >
                                    Отправить отзыв
                                </button>
                            </form>
                        ) : (
                            <div className="border-t pt-6 text-center">
                                <p className="text-gray-600 mb-4">
                                    Войдите, чтобы оставить отзыв
                                </p>
                                <button
                                    onClick={() =>
                                        navigate("/login", {
                                            state: { from: location.pathname },
                                        })
                                    }
                                    className="bg-[#009746] hover:bg-[#007a3d] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg"
                                >
                                    Войти
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DetailPage;
