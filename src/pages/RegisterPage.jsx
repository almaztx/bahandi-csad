import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await register(email, password);
            navigate("/");
        } catch (err) {
            setError("Ошибка регистрации. Возможно, email уже занят.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h2 className="text-3xl font-bold text-[#009746] text-center mb-8">
                    Регистрация
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#009746]"
                    />
                    <input
                        type="password"
                        placeholder="Пароль (мин. 6 символов)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength="6"
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#009746]"
                    />
                    {error && (
                        <p className="text-red-500 text-center">{error}</p>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-[#E35A1B] text-white rounded-lg hover:bg-orange-600 disabled:opacity-70 transition"
                    >
                        {loading ? "Создаём аккаунт..." : "Зарегистрироваться"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;
