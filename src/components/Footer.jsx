import React from 'react';

// Inline SVG for the logo icon.
const HeroIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9V6.75A2.25 2.25 0 0 0 18.75 4.5H15.75a3 3 0 0 1-3-3V12c0 2.25 1.8 4.5 4.05 4.5" />
    </svg>
);

const Logo = () => (
    <div className="flex items-center justify-center space-x-2">
        <HeroIcon />
        <span className="text-3xl font-bold text-white">Rolesource</span>
    </div>
);

// Social media icons using inline SVG.
const LinkedinIcon = () => (
    <svg fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-8 h-8 hover:text-white transition-colors">
        <path d="M16.32 8.35v11.83h-3.34V8.35h3.34zM11.66 8.35v11.83H8.32V8.35h3.34zM1.33 6.94c0 .8.65 1.45 1.45 1.45h2.95c.8 0 1.45-.65 1.45-1.45s-.65-1.45-1.45-1.45H2.78c-.8 0-1.45.65-1.45 1.45zM22.83 8.35v11.83h-3.34v-5.46c0-1.3-.1-2.9-1.58-2.9-1.58 0-1.83 1.23-1.83 2.82v5.54h-3.34v-5.6c0-1.44-.04-2.88-.12-4.14h3.19c-.06 0 .02.62.2.98.5 1.05 1.54 2.8 3.44 2.8 3.5 0 4.14-2.3 4.14-5.32V8.35h-3.34z"></path>
    </svg>
);

const TwitterIcon = () => (
    <svg fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-8 h-8 hover:text-white transition-colors">
        <path d="M22.46 6.07a1.07 1.07 0 0 1-.3.81 1.05 1.05 0 0 1-.81.3c-.56.12-.76.77-.73 1.41-.01.3-.08.6-.2.9-.22.61-.53 1.15-.98 1.6-1.55 1.6-3.8 2.56-6.4 2.57-1.39 0-2.65-.28-3.79-.8a9.49 9.49 0 0 1-2.92-2.14 7.63 7.63 0 0 1-.95-1.07c-.43-.54-.75-1.09-1.04-1.63a.85.85 0 0 1 .13-.98c.2-.18.4-.23.63-.15 1.44.5 2.87.8 4.29.93.4-.04.81-.11 1.21-.21.43-.11.85-.24 1.27-.37.75-.24 1.46-.56 2.1-1 1.3-1.03 2.2-2.4 2.7-4 .3-.9.4-1.8.4-2.8l.05-.7a.88.88 0 0 1 .79-.76c.49-.07 1-.16 1.49-.24a.8.8 0 0 1 1.04.57c.21.67.33 1.34.33 2.02z" />
    </svg>
);

// Footer component with copyright information and social media links.
const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 px-4 md:px-8">
            <div className="container mx-auto text-center">
                <Logo />
                <p className="mt-4 text-sm">&copy; 2024 Rolesource. All rights reserved.</p>
                <div className="flex justify-center space-x-4 mt-6">
                    <a href="https://www.linkedin.com/company/rolesource" target="_blank" rel="noopener noreferrer">
                        <LinkedinIcon />
                    </a>
                    <a href="https://x.com/rolesource" target="_blank" rel="noopener noreferrer">
                        <TwitterIcon />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;