"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Square, Monitor, Folder, FileText } from 'lucide-react';
import products from '@/data/products.json';
import { getProductImage, getSlug } from '@/lib/utils';

// Desktop Icon Component
const DesktopIcon = ({ label, icon: Icon, onClick }: { label: string, icon: any, onClick: () => void }) => (
    <button
        onClick={onClick}
        className="flex flex-col items-center gap-1 w-24 p-2 hover:bg-blue-800/50 group focus:outline-none focus:bg-blue-800/50"
    >
        <Icon className="w-10 h-10 text-white drop-shadow-md" />
        <span className="text-white text-xs font-medium drop-shadow-md bg-transparent group-focus:bg-blue-800 px-1">
            {label}
        </span>
    </button>
);

// Window Component
const Window = ({
    id,
    title,
    children,
    onClose,
    isActive,
    onFocus,
    initialPos
}: {
    id: string,
    title: string,
    children: React.ReactNode,
    onClose: () => void,
    isActive: boolean,
    onFocus: () => void,
    initialPos: { x: number, y: number }
}) => {
    return (
        <motion.div
            drag
            dragMomentum={false}
            initial={initialPos}
            onMouseDown={onFocus}
            className={`absolute w-[90vw] md:w-96 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-black border-r-black shadow-xl flex flex-col ${isActive ? 'z-50' : 'z-10'}`}
        >
            {/* Title Bar */}
            <div className={`px-1 py-0.5 flex justify-between items-center ${isActive ? 'bg-gradient-to-r from-blue-900 to-blue-600' : 'bg-gray-400'}`}>
                <span className="text-white font-bold text-sm truncate px-1">{title}</span>
                <div className="flex gap-1">
                    <button className="w-4 h-4 bg-[#c0c0c0] border border-t-white border-l-white border-b-black border-r-black flex items-center justify-center active:border-t-black active:border-l-black active:border-b-white active:border-r-white">
                        <Minus className="w-3 h-3" />
                    </button>
                    <button className="w-4 h-4 bg-[#c0c0c0] border border-t-white border-l-white border-b-black border-r-black flex items-center justify-center active:border-t-black active:border-l-black active:border-b-white active:border-r-white">
                        <Square className="w-2 h-2" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onClose(); }}
                        className="w-4 h-4 bg-[#c0c0c0] border border-t-white border-l-white border-b-black border-r-black flex items-center justify-center active:border-t-black active:border-l-black active:border-b-white active:border-r-white"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-1 flex-1">
                <div className="bg-white h-full border border-t-black border-l-black border-b-white border-r-white p-2 overflow-auto max-h-[400px]">
                    {children}
                </div>
            </div>
        </motion.div>
    );
};

export default function DesktopHero() {
    const [openWindows, setOpenWindows] = useState<string[]>(['welcome']);
    const [activeWindow, setActiveWindow] = useState('welcome');
    const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
    const constraintsRef = useRef(null);

    const toggleWindow = (id: string) => {
        if (openWindows.includes(id)) {
            setActiveWindow(id);
        } else {
            setOpenWindows([...openWindows, id]);
            setActiveWindow(id);
        }
    };

    const closeWindow = (id: string) => {
        setOpenWindows(openWindows.filter(w => w !== id));
    };

    // Get a few random products for the "Featured" windows
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="relative h-[calc(100dvh-140px)] bg-[#008080] overflow-hidden" ref={constraintsRef}>

            {/* Desktop Icons */}
            <div className="absolute top-4 left-4 flex flex-col gap-4 z-0">
                <DesktopIcon label="My Computer" icon={Monitor} onClick={() => toggleWindow('computer')} />
                <DesktopIcon label="Recycle Bin" icon={Folder} onClick={() => toggleWindow('recycle')} />
                <DesktopIcon label="Catalog.txt" icon={FileText} onClick={() => toggleWindow('catalog')} />

                {featuredProducts.map((p, i) => (
                    <DesktopIcon
                        key={i}
                        label={p.title.substring(0, 10) + "..."}
                        icon={FileText}
                        onClick={() => toggleWindow(`product-${i}`)}
                    />
                ))}
            </div>

            {/* Windows */}
            <AnimatePresence>
                {openWindows.includes('welcome') && (
                    <Window
                        key="welcome"
                        id="welcome"
                        title="Welcome to Failed Co."
                        isActive={activeWindow === 'welcome'}
                        onFocus={() => setActiveWindow('welcome')}
                        onClose={() => closeWindow('welcome')}
                        initialPos={{ x: 100, y: 50 }}
                    >
                        <div className="text-center space-y-4">
                            <h2 className="text-2xl font-black uppercase">Welcome User</h2>
                            <p>You have accessed the Failed Co. intranet.</p>
                            <p>Please browse our selection of liquidated assets.</p>
                            <Link href="/catalog" className="inline-block web1-button border-2 border-black bg-[#c0c0c0] active:bg-gray-400">
                                ENTER STORE
                            </Link>
                        </div>
                    </Window>
                )}




                {openWindows.includes('computer') && (
                    <Window
                        key="computer"
                        id="computer"
                        title="My Computer"
                        isActive={activeWindow === 'computer'}
                        onFocus={() => setActiveWindow('computer')}
                        onClose={() => closeWindow('computer')}
                        initialPos={{ x: 50, y: 50 }}
                    >
                        <div className="grid grid-cols-4 gap-4">
                            <div className="flex flex-col items-center gap-1 group cursor-pointer">
                                <div className="w-10 h-10 bg-gray-200 border-2 border-black flex items-center justify-center">
                                    <span className="font-bold">C:</span>
                                </div>
                                <span className="text-xs text-center bg-blue-800 text-white px-1">Local Disk</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 group cursor-pointer">
                                <div className="w-10 h-10 bg-gray-200 border-2 border-black flex items-center justify-center">
                                    <span className="font-bold">A:</span>
                                </div>
                                <span className="text-xs text-center">3½ Floppy</span>
                            </div>
                            <div className="col-span-4 mt-4 border-t border-gray-400 pt-2 text-sm">
                                <p>1 Object(s) selected</p>
                                <p>Free Space: 0KB</p>
                            </div>
                        </div>
                    </Window>
                )}

                {openWindows.includes('recycle') && (
                    <Window
                        key="recycle"
                        id="recycle"
                        title="Recycle Bin"
                        isActive={activeWindow === 'recycle'}
                        onFocus={() => setActiveWindow('recycle')}
                        onClose={() => closeWindow('recycle')}
                        initialPos={{ x: 300, y: 300 }}
                    >
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 p-1 hover:bg-blue-800 hover:text-white cursor-pointer">
                                <FileText className="w-4 h-4" />
                                <span className="text-sm">ethics_compliance.pdf</span>
                            </div>
                            <div className="flex items-center gap-2 p-1 hover:bg-blue-800 hover:text-white cursor-pointer">
                                <FileText className="w-4 h-4" />
                                <span className="text-sm">audit_records_2001.xls</span>
                            </div>
                            <div className="flex items-center gap-2 p-1 hover:bg-blue-800 hover:text-white cursor-pointer">
                                <FileText className="w-4 h-4" />
                                <span className="text-sm">customer_funds.txt</span>
                            </div>
                        </div>
                    </Window>
                )}

                {openWindows.includes('catalog') && (
                    <Window
                        key="catalog"
                        id="catalog"
                        title="Catalog.txt - Notepad"
                        isActive={activeWindow === 'catalog'}
                        onFocus={() => setActiveWindow('catalog')}
                        onClose={() => closeWindow('catalog')}
                        initialPos={{ x: 150, y: 150 }}
                    >
                        <div className="font-mono text-sm whitespace-pre-wrap">
                            CATALOG LISTING 2025
                            --------------------
                            {products.map(p => `- ${p.title} (${p.price})`).join('\n')}
                        </div>
                    </Window>
                )}

                {featuredProducts.map((p, i) => {
                    const id = `product-${i}`;
                    if (!openWindows.includes(id)) return null;

                    const imagePath = getProductImage(p);
                    const slug = getSlug(p.title);

                    return (
                        <Window
                            key={id}
                            id={id}
                            title={p.title}
                            isActive={activeWindow === id}
                            onFocus={() => setActiveWindow(id)}
                            onClose={() => closeWindow(id)}
                            initialPos={{ x: 200 + (i * 40), y: 100 + (i * 40) }}
                        >
                            <div className="flex flex-col gap-2">
                                <div className="relative aspect-square w-full border border-black">
                                    <Image src={imagePath} alt={p.title} fill className="object-cover" />
                                </div>
                                <h3 className="font-bold">{p.title}</h3>
                                <p className="text-sm">{p.price}</p>
                                <Link href={`/product/${slug}`} className="web1-button text-center text-xs">
                                    VIEW DETAILS
                                </Link>
                            </div>
                        </Window>
                    );
                })}
            </AnimatePresence>

            {/* Start Menu */}
            <AnimatePresence>
                {isStartMenuOpen && (
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        className="absolute bottom-10 left-0 w-48 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-black border-r-black shadow-xl z-[110] flex flex-col"
                    >
                        <div className="bg-gradient-to-b from-blue-900 to-blue-600 w-6 absolute left-0 top-0 bottom-0 flex items-end justify-center pb-2">
                            <span className="text-white font-bold -rotate-90 text-lg tracking-widest whitespace-nowrap">FAILED 98</span>
                        </div>
                        <div className="pl-8 py-1 pr-1 flex flex-col gap-1">
                            <Link href="/catalog" className="flex items-center gap-2 p-2 hover:bg-blue-800 hover:text-white group">
                                <Folder className="w-6 h-6 text-yellow-500" />
                                <span className="font-bold text-sm">Programs</span>
                            </Link>
                            <Link href="/about" className="flex items-center gap-2 p-2 hover:bg-blue-800 hover:text-white group">
                                <FileText className="w-6 h-6 text-white" />
                                <span className="font-bold text-sm">Documents</span>
                            </Link>
                            <Link href="/contact" className="flex items-center gap-2 p-2 hover:bg-blue-800 hover:text-white group">
                                <Monitor className="w-6 h-6 text-blue-300" />
                                <span className="font-bold text-sm">Settings</span>
                            </Link>
                            <div className="border-t border-gray-500 my-1"></div>
                            <button onClick={() => window.location.reload()} className="flex items-center gap-2 p-2 hover:bg-blue-800 hover:text-white group w-full text-left">
                                <div className="w-6 h-6 bg-black flex items-center justify-center">
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                </div>
                                <span className="font-bold text-sm">Shut Down...</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Taskbar */}
            <div className="absolute bottom-0 left-0 w-full h-10 bg-[#c0c0c0] border-t-2 border-white flex items-center px-2 gap-2 z-[100]">
                <button
                    onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
                    className={`flex items-center gap-1 px-2 py-1 border-2 font-bold ${isStartMenuOpen ? 'bg-gray-300 border-t-black border-l-black border-b-white border-r-white' : 'bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black'}`}
                >
                    <div className="w-4 h-4 bg-black"></div>
                    Start
                </button>
                <div className="w-[2px] h-6 bg-gray-400 mx-1"></div>
                {openWindows.map(id => (
                    <button
                        key={id}
                        onClick={() => setActiveWindow(id)}
                        className={`px-4 py-1 text-sm truncate max-w-[150px] border-2 ${activeWindow === id ? 'bg-gray-300 border-t-black border-l-black border-b-white border-r-white font-bold' : 'bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black'}`}
                    >
                        {id}
                    </button>
                ))}
                <div className="ml-auto border-2 border-t-black border-l-black border-b-white border-r-white px-2 py-1 text-xs font-mono bg-[#c0c0c0]">
                    9:41 AM
                </div>
            </div>
        </div>
    );
}
