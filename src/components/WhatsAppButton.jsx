import React from 'react';

// Inline SVG for the WhatsApp icon.
const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" stroke="none" viewBox="0 0 24 24" className="w-6 h-6">
        <path d="M12.04 2.49c-5.26 0-9.52 4.26-9.52 9.52 0 1.99.62 3.84 1.68 5.34l-1.8 5.48 5.61-1.76c1.47.8 3.1 1.22 4.8 1.22 5.26 0 9.52-4.26 9.52-9.52s-4.26-9.52-9.52-9.52zm3.62 13.56c-.2-.09-.94-.46-1.09-.52-.16-.07-.27-.09-.38.09-.12.21-.46.52-.56.63-.12.12-.22.13-.42.04-.2-.09-.85-.31-1.62-.99-.6-.53-1.01-1.2-1.13-1.39-.12-.2-.01-.19.08-.35.08-.13.19-.3.28-.46.09-.16.05-.28-.01-.4-.07-.12-.38-.93-.52-1.26-.14-.32-.29-.27-.42-.27-.14 0-.3-.02-.46-.02-.16 0-.42.06-.63.26-.2.2-.77.77-.77 1.88 0 1.12.79 2.19.89 2.33.11.13 1.56 2.36 3.77 3.23 2.21.87 2.21.58 2.61.54.4-.04.94-.38 1.09-.76.16-.39.16-.72.11-.87-.04-.15-.14-.24-.26-.3z" />
    </svg>
);

const WhatsAppButton = ({ phoneNumber }) => {
    const handleChatClick = () => {
        const url = `https://wa.me/${phoneNumber.replace(/\D/g, '')}`;
        window.open(url, '_blank');
    };

    return (
        <button
            onClick={handleChatClick}
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-colors"
            aria-label="Chat on WhatsApp"
        >
            <WhatsAppIcon />
        </button>
    );
};

export default WhatsAppButton;