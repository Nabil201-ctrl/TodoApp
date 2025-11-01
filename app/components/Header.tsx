"use client";

import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const Header = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header
            className={`relative h-64 md:h-80 bg-cover bg-center bg-no-repeat transition-all duration-500 ${theme === 'light'
                    ? 'bg-[url("/images/image.png")]'
                    : 'bg-[url("/images/img.png")]'
                }`}
        >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/60 to-purple-600/60 mix-blend-multiply" />

            {/* Header content */}
            <div className="relative max-w-xl mx-auto pt-16 px-6 md:px-0 flex justify-between items-center">
                <h1 className="text-4xl font-bold tracking-[0.3em] text-white uppercase">
                    Todo
                </h1>
                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="p-1 text-white hover:text-gray-300 transition-colors"
                >
                    {theme === 'light' ? (
                        <Moon size={30} className="stroke-white" />
                    ) : (
                        <Sun size={30} className="text-white" />
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
