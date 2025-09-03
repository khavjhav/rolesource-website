import React from 'react';

// Call to action component.
const CtaSection = () => {
    return (
        <section id="contact" className="py-20 px-4 md:px-8">
            <div className="container mx-auto text-center">
                <div className="bg-indigo-600 text-white p-12 rounded-3xl shadow-lg">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Find Your Perfect Match?
                    </h2>
                    <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
                        Join Rolesource today and experience the future of remote talent acquisition.
                    </p>
                    <a href="#" className="px-8 py-4 bg-white text-indigo-600 rounded-full text-lg font-bold hover:bg-gray-100 transition-colors transform hover:scale-105">
                        Start Your Free Trial
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;