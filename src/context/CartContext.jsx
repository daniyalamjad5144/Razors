import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [orders, setOrders] = useState([]);

    // Helper to get user-specific storage keys
    const getCartKey = () => user ? `razors_cart_${user.id || user.email}` : 'razors_cart_guest';
    const getOrdersKey = () => user ? `razors_orders_${user.id || user.email}` : 'razors_orders_guest';

    // Load data whenever user changes
    useEffect(() => {
        const storedCart = localStorage.getItem(getCartKey());
        setCartItems(storedCart ? JSON.parse(storedCart) : []);

        const storedOrders = localStorage.getItem(getOrdersKey());
        setOrders(storedOrders ? JSON.parse(storedOrders) : []);
    }, [user]);

    // Save cart data
    const saveCart = (items) => {
        setCartItems(items);
        localStorage.setItem(getCartKey(), JSON.stringify(items));
    };

    // Save orders data
    const saveOrders = (updatedOrders) => {
        setOrders(updatedOrders);
        localStorage.setItem(getOrdersKey(), JSON.stringify(updatedOrders));
    };


    const addToCart = (product) => {
        if (!user) {
            alert('Please Login to add items to cart.');
            return;
        }
        const existing = cartItems.find(item => item.id === product.id);
        let updated;
        if (existing) {
            updated = cartItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
        } else {
            updated = [...cartItems, { ...product, quantity: 1 }];
        }
        saveCart(updated);
    };

    const removeFromCart = (productId) => {
        const updated = cartItems.filter(item => item.id !== productId);
        saveCart(updated);
    };

    const updateQuantity = (productId, delta) => {
        const updated = cartItems.map(item => {
            if (item.id === productId) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        });
        saveCart(updated);
    };

    const checkout = () => {
        if (cartItems.length === 0) return;
        
        const newOrder = {
            id: `ORD-${Date.now()}`,
            date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }),
            items: [...cartItems],
            total: cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0),
            status: 'Delivered'
        };

        const updatedOrders = [newOrder, ...orders];
        saveOrders(updatedOrders);
        
        // Clear cart
        saveCart([]);
        return newOrder;
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, checkout, orders }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
