"use client";
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { count, openCart } = useCart();

  return (
    <header className="border-b-2 border-black p-4 flex justify-between items-center bg-white sticky top-0 z-[140]">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-black rounded-full animate-pulse"></div>
        <Link href="/" className="text-2xl font-bold uppercase tracking-tighter hover:underline decoration-blue-700 decoration-2">
          FAILED CO.
        </Link>
      </div>
      <nav className="hidden md:flex gap-6 font-bold">
        <Link href="/" className="hover:text-blue-700 hover:underline">HOME</Link>
        <Link href="/catalog" className="hover:text-blue-700 hover:underline">CATALOG</Link>
        <Link href="/about" className="hover:text-blue-700 hover:underline">ABOUT</Link>
        <Link href="/contact" className="hover:text-blue-700 hover:underline">CONTACT</Link>
      </nav>
      <button onClick={openCart} className="web1-button text-sm">
        CART ({count})
      </button>
    </header>
  );
}
