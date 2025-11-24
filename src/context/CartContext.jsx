import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (item) => {
        setCartItems((prev) => {
            const existing = prev.find((p) => p.name === item.name);
            if (existing) {
                return prev.map((p) =>
                    p.name === item.name ? { ...p, count: p.count + 1 } : p
                );
            }
            return [...prev, { ...item, count: 1 }];
        });
    };

    const removeFromCart = (name) => {
        setCartItems((prev) => prev.filter((item) => item.name !== name));
    };

    const toggleCart = () => setIsCartOpen((prev) => !prev);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                isCartOpen,
                toggleCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
