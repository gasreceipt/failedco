import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Header from "@/components/Header";
import Marquee from "@/components/Marquee";
import CartModal from "@/components/CartModal";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
    metadataBase: new URL('https://failedco.com'),
    title: {
        default: "FAILED CO. | Corporate Disaster Merch",
        template: "%s | FAILED CO."
    },
    description: "The official store for failed companies. Buy merchandise from Enron, Lehman Brothers, Theranos, and more. Celebrating corporate disasters since 2001.",
    keywords: ["failed companies", "corporate merch", "enron shirt", "lehman brothers hoodie", "finance memes", "web 1.0 store"],
    openGraph: {
        title: "FAILED CO. | Corporate Disaster Merch",
        description: "The official store for failed companies. Wear the ruin.",
        url: 'https://failedco.com',
        siteName: 'FAILED CO.',
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: "FAILED CO. | Corporate Disaster Merch",
        description: "The official store for failed companies. Wear the ruin.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen flex flex-col">
                <CartProvider>
                    <CartModal />
                    <Marquee />
                    <Header />
                    <main className="flex-1 flex flex-col">
                        {children}
                    </main>
                    <footer className="border-t-2 border-black p-8 text-center text-sm font-bold uppercase bg-gray-100 flex flex-col gap-2">
                        <p>© 2025 FAILED CO. EST. 2001. ALL RIGHTS RESERVED.</p>
                        <p className="text-xs text-gray-500">
                            MADE BY <a href="https://maxwell.ltd" target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 hover:underline">MAXWELL (MAXWELL.LTD)</a>
                        </p>
                    </footer>
                </CartProvider>
                <Analytics />
            </body>
        </html>
    );
}
