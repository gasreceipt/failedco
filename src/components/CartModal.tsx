"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

export default function CartModal() {
    const { items, isOpen, closeCart, removeFromCart, total } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black z-[150]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white border-l-4 border-black z-[160] shadow-2xl flex flex-col"
                    >
                        <div className="p-4 border-b-2 border-black flex justify-between items-center bg-yellow-300">
                            <h2 className="text-2xl font-black uppercase flex items-center gap-2">
                                <ShoppingBag className="w-6 h-6" />
                                Your Loot
                            </h2>
                            <button onClick={closeCart} className="p-2 hover:bg-black hover:text-white transition-colors rounded-full">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                                    <ShoppingBag className="w-16 h-16 mb-4" />
                                    <p className="text-xl font-bold">YOUR CART IS EMPTY</p>
                                    <p>BUY SOMETHING BEFORE IT CRASHES</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.slug}
                                        className="flex gap-4 border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        <div className="relative w-20 h-20 border border-black bg-gray-100 shrink-0">
                                            <Image src={item.image} alt={item.title} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-bold text-sm line-clamp-2 leading-tight">{item.title}</h3>
                                                <p className="text-xs text-gray-500 font-mono mt-1">{item.price} x {item.quantity}</p>
                                            </div>
                                            <div className="flex justify-between items-end">
                                                <span className="font-bold bg-black text-white px-1 text-sm">
                                                    ${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}
                                                </span>
                                                <button
                                                    onClick={() => removeFromCart(item.slug)}
                                                    className="text-red-600 hover:bg-red-100 p-1 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        <div className="p-4 border-t-2 border-black bg-gray-50">
                            <div className="flex justify-between items-center mb-4 text-xl font-black">
                                <span>TOTAL</span>
                                <span>{total}</span>
                            </div>
                            <button className="web1-button w-full py-4 text-xl uppercase tracking-widest bg-black text-white hover:bg-gray-800 hover:text-white">
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
