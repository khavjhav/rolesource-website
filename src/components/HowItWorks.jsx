import React from 'react';

// Icons for the "How It Works" section.
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
);

const ConnectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-indigo-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a3.75 3.75 0 0 1-5.303-5.303l1.5-1.5a3.75 3.75 0 0 0-5.303-5.303l-1.5 1.5a4.5 4.5 0 0 1 1.242 7.244" />
    </svg>
);

// Component for the "How It Works" section.
const HowItWorks = () => {
    return (
        <section className="py-20 px-4 md:px-8">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12">
                    How It Works
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg border border-gray-100 transform transition-transform duration-300 hover:scale-105">
                        <div className="p-4 bg-indigo-100 rounded-full mb-4">
                            <UserIcon />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Create Your Profile</h3>
                        <p className="text-gray-600 text-center">
                            Tell our platform about your needs, from skills to project requirements and budget. It only takes a few minutes.
                        </p>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg border border-gray-100 transform transition-transform duration-300 hover:scale-105">
                        <div className="p-4 bg-indigo-100 rounded-full mb-4">
                            <SearchIcon />
                        </div>
                        <h3 className="text-xl font-bold mb-2">AI-Powered Matching</h3>
                        <p className="text-gray-600 text-center">
                            Our proprietary AI algorithm sifts through thousands of vetted VA profiles to find the most compatible matches.
                        </p>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg border border-gray-100 transform transition-transform duration-300 hover:scale-105">
                        <div className="p-4 bg-indigo-100 rounded-full mb-4">
                            <ConnectIcon />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Connect & Collaborate</h3>
                        <p className="text-gray-600 text-center">
                            Review your matches, connect with your chosen VA, and manage everything from a single, intuitive dashboard.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;