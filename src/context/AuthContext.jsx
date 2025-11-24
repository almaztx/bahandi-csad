import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const API_BASE = "https://1c652a22108480ea.mokky.dev";

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        localStorage.getItem("authToken") || null
    );
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // важно для SSR/первой загрузки

    // При монтировании — проверяем токен и получаем данные пользователя
    useEffect(() => {
        const loadUser = async () => {
            const savedToken = localStorage.getItem("authToken");
            if (!savedToken) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(`${API_BASE}/auth_me`, {
                    headers: {
                        Authorization: `Bearer ${savedToken}`,
                    },
                });

                if (response.ok) {
                    const userData = await response.json();
                    setUser(userData);
                    setToken(savedToken);
                } else {
                    // Токен невалидный — чистим
                    logout();
                }
            } catch (err) {
                console.error("Ошибка проверки токена:", err);
                logout();
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const loginSuccess = (userData, newToken) => {
        setUser(userData);
        setToken(newToken);
        localStorage.setItem("authToken", newToken);
    };

    const register = async (email, password) => {
        try {
            const response = await fetch(`${API_BASE}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                loginSuccess(data.data, data.token); // Mokky возвращает data и token
                return { success: true };
            } else {
                return {
                    success: false,
                    error: data.message || "Ошибка регистрации",
                };
            }
        } catch (e) {
            return { success: false, error: "Нет связи с сервером" };
        }
    };

    const login = async (email, password) => {
        try {
            const response = await fetch(`${API_BASE}/auth`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                loginSuccess(data.data, data.token);
                return { success: true };
            } else {
                return {
                    success: false,
                    error: data.message || "Неверный логин или пароль",
                };
            }
        } catch (e) {
            return { success: false, error: "Нет связи с сервером" };
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("authToken");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading, // ← полезно, чтобы не показывать контент до проверки
                login,
                register,
                logout,
                isAuthenticated: !!token && !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
