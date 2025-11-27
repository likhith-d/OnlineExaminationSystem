import React from 'react';

const Footer = () => {
    const names = [
        "Likhith D (2300032720)",
        "Keerthan PVS (2300032743)",
        "Manocharan S (2300030647)"
    ];

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white py-2 overflow-hidden z-50">
            <div className="animate-marquee whitespace-nowrap flex space-x-10">
                {/* Duplicate the list to ensure smooth infinite scrolling */}
                {[...names, ...names, ...names, ...names].map((name, index) => (
                    <span key={index} className="text-sm font-medium mx-4">
                        {name}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Footer;
