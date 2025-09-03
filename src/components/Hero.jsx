import React from 'react';

// Hero section component with the main headline and call to action.
const Hero = () => {
    return (
        <section className="bg-gray-50 pt-28 pb-20 px-4 md:px-8">
            <div className="container mx-auto text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
                    Your AI-Powered Match for Virtual Assistants
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                    Rolesource is the B2B SaaS platform that intelligently connects your business with the perfect virtual assistant, leveraging proprietary AI for a seamless, data-driven match.
                </p>
                <a href="#contact" className="px-8 py-4 bg-indigo-600 text-white rounded-full text-lg font-bold hover:bg-indigo-700 transition-colors transform hover:scale-105">
                    Find Your Assistant
                </a>
            </div>
        </section>
    );
};

export default Hero;