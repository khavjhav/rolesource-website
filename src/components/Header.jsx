"use client";
import React from 'react';
import WhatsAppButton from './WhatsAppButton';

// Inline SVG for the logo icon.
const HeroIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9V6.75A2.25 2.25 0 0 0 18.75 4.5H15.75a3 3 0 0 1-3-3V12c0 2.25 1.8 4.5 4.05 4.5" />
    </svg>
);

const Logo = () => (
    <div className="flex items-center space-x-2">
        <HeroIcon />
        <span className="text-3xl font-bold text-gray-900">Rolesource</span>
    </div>
);

// Header component with a fixed navigation bar.
const Header = () => {
    return (
        <header className="fixed w-full z-10 bg-white shadow-sm">
            <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Logo />
                <a href="#contact" className="hidden sm:inline-flex px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-colors">
                    Get Started
                </a>
                <WhatsAppButton phoneNumber="8801722295959" />
            </nav>
        </header>
    );
};

export default Header;
