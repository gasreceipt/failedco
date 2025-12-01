"use client";

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import products from '@/data/products.json';
import { useCart } from '@/context/CartContext';
import { use, useState } from 'react';
import { getAllProductImages, getSlug } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const { addToCart } = useCart();
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const product = products.find(p => getSlug(p.title) === slug);

    if (!product) {
        notFound();
    }

    const images = getAllProductImages(product);

    return (
        <div className="p-4 md:p-8 bg-gray-50 flex-1 flex items-center justify-center">
            <div className="max-w-6xl w-full bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Image Section */}
                <div className="flex flex-col gap-4">
                    <div className="relative aspect-square border-2 border-black bg-gray-200 overflow-hidden">
                        <motion.div
                            key={selectedImageIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full relative"
                        >
                            <Image
                                src={images[selectedImageIndex]}
                                alt={product.title}
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                    {/* Gallery Thumbs */}
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {images.map((img: string, idx: number) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImageIndex(idx)}
                                className={`relative w-20 h-20 border-2 shrink-0 transition-all ${selectedImageIndex === idx ? 'border-blue-600 ring-2 ring-blue-600' : 'border-black hover:opacity-80'}`}
                            >
                                <Image src={img} alt={`${product.title} ${idx}`} fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Details Section */}
                <div className="flex flex-col gap-6">
                    <div>
                        <Link href="/" className="text-sm font-bold text-blue-700 hover:underline mb-4 block">← BACK TO CATALOG</Link>
                        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-2">{product.title}</h1>
                        <div className="text-2xl font-bold bg-yellow-300 inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {product.price}
                        </div>
                    </div>

                    <div className="border-t-2 border-black pt-4">
                        <h3 className="font-bold mb-2 uppercase">Description</h3>
                        <p className="text-lg leading-relaxed font-medium text-gray-800">
                            {product.description}
                        </p>
                    </div>

                    <div className="mt-auto">
                        <button
                            onClick={() => addToCart({
                                slug,
                                title: product.title,
                                price: product.price,
                                image: images[0]
                            })}
                            className="web1-button w-full text-center uppercase tracking-wider text-xl py-4 bg-black text-white hover:bg-gray-800 hover:text-white"
                        >
                            Add to Cart
                        </button>
                        <p className="text-xs text-center mt-2 text-gray-500 font-bold">
                            SECURE CHECKOUT (NOT REALLY)
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
