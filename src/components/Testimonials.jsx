import React from 'react';

// Testimonials section component with user feedback.
const Testimonials = () => {
    return (
        <section className="bg-gray-100 py-20 px-4 md:px-8">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12">
                    What Our Users Say
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <p className="text-gray-700 mb-4 italic">
                            "Rolesource helped me find the perfect virtual assistant for my business development needs. The matching process was incredibly accurate and saved me dozens of hours of searching."
                        </p>
                        <div className="flex items-center justify-center space-x-4">
                            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                            <span className="font-semibold text-gray-800">Jane Doe, Founder of Innovate Co.</span>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <p className="text-gray-700 mb-4 italic">
                            "The platform is so intuitive and efficient. The AI match was spot on, and the built-in communication tools made onboarding my new VA a breeze."
                        </p>
                        <div className="flex items-center justify-center space-x-4">
                            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                            <span className="font-semibold text-gray-800">John Smith, CEO of Global Solutions</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;