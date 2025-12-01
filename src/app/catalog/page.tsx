"use client";

import Image from 'next/image';
import Link from 'next/link';
import products from '@/data/products.json';
import { useCart } from '@/context/CartContext';
import { getProductImage, getSlug } from '@/lib/utils';

export default function Catalog() {
    const { addToCart } = useCart();

    return (
        <div className="p-4 md:p-8 bg-gray-50 flex-1">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 border-2 border-black bg-white p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2">
                        Catalog
                    </h1>
                    <p className="font-bold text-lg">
                        BROWSE THE RUINS OF CAPITALISM. ALL SALES FINAL. NO REFUNDS.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => {
                        const imagePath = getProductImage(product);
                        const slug = getSlug(product.title);

                        return (
                            <div key={index} className="bg-white border-2 border-black flex flex-col shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
                                <Link href={`/product/${slug}`} className="block relative aspect-square border-b-2 border-black bg-gray-200 overflow-hidden group">
                                    <Image
                                        src={imagePath}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {product.price && (
                                        <div className="absolute top-4 right-4 bg-yellow-300 border-2 border-black px-3 py-1 font-bold text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                            {product.price}
                                        </div>
                                    )}
                                </Link>

                                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                                    <div>
                                        <Link href={`/product/${slug}`}>
                                            <h2 className="text-xl font-bold uppercase leading-tight mb-2 line-clamp-2 hover:underline decoration-blue-700">
                                                {product.title}
                                            </h2>
                                        </Link>
                                        <p className="text-sm font-medium text-gray-600 line-clamp-3">
                                            {product.description}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => addToCart({
                                            slug,
                                            title: product.title,
                                            price: product.price,
                                            image: imagePath
                                        })}
                                        className="web1-button w-full text-center uppercase tracking-wider"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
