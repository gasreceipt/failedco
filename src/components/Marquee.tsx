"use client";

import { motion } from "framer-motion";

export default function Marquee() {
    return (
        <div className="overflow-hidden whitespace-nowrap border-b-2 border-black bg-yellow-300 py-2">
            <motion.div
                className="inline-block"
                animate={{ x: "-50%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 20,
                }}
            >
                <span className="mr-8 text-sm font-bold uppercase tracking-widest">
                    *** WELCOME TO FAILED CO. *** CELEBRATING CORPORATE DISASTERS *** ENRON, LEHMAN, THERANOS *** BUY THE DIP *** Y2K COMPLIANT ***
                    *** WELCOME TO FAILED CO. *** CELEBRATING CORPORATE DISASTERS *** ENRON, LEHMAN, THERANOS *** BUY THE DIP *** Y2K COMPLIANT ***
                </span>
                <span className="mr-8 text-sm font-bold uppercase tracking-widest">
                    *** WELCOME TO FAILED CO. *** CELEBRATING CORPORATE DISASTERS *** ENRON, LEHMAN, THERANOS *** BUY THE DIP *** Y2K COMPLIANT ***
                    *** WELCOME TO FAILED CO. *** CELEBRATING CORPORATE DISASTERS *** ENRON, LEHMAN, THERANOS *** BUY THE DIP *** Y2K COMPLIANT ***
                </span>
            </motion.div>
        </div>
    );
}
