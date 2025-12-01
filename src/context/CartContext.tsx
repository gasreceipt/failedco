"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CartItem = {
    slug: string;
    title: string;
    price: string;
    image: string;
    quantity: number;
};

type CartContextType = {
    items: CartItem[];
    isOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (slug: string) => void;
    count: number;
    total: string;
};

const CartContext = createContext<CartContextType>({
    items: [],
    isOpen: false,
    openCart: () => { },
    closeCart: () => { },
    addToCart: () => { },
    removeFromCart: () => { },
    count: 0,
    total: "$0.00",
});

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const openCart = () => setIsOpen(true);
    const closeCart = () => setIsOpen(false);

    const addToCart = (newItem: Omit<CartItem, 'quantity'>) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.slug === newItem.slug);
            if (existing) {
                return prev.map((i) =>
                    i.slug === newItem.slug ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { ...newItem, quantity: 1 }];
        });
        setIsOpen(true);
    };

    const removeFromCart = (slug: string) => {
        setItems((prev) => prev.filter((i) => i.slug !== slug));
    };

    const count = items.reduce((acc, item) => acc + item.quantity, 0);

    const total = items.reduce((acc, item) => {
        const price = parseFloat(item.price.replace('$', '')) || 0;
        return acc + price * item.quantity;
    }, 0).toFixed(2);

    return (
        <CartContext.Provider value={{ items, isOpen, openCart, closeCart, addToCart, removeFromCart, count, total: `$${total}` }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
