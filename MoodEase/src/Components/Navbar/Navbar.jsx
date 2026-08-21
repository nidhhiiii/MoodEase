import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from "../../assets/image.png"
import './Navbar.css'

const navLinks = [
    { title: "Home", href: "/" },
    {
        title: "Track Mood",
        subLinks: [

            { title: "Mood Calendar", href: "/moodcalendar" },
            { title: "Mood Analytics", href: "/moodanalytics" },

        ]
    },
    {
        title: "Activities",
        subLinks: [
            { title: "Quick Games", href: "/quickgames" },
            { title: "Relaxation", href: "/relaxations" },
           
        ]
    },
    {
        title: "Food",
        subLinks: [
            { title: "Happy Foods", href: "/happyfood" },
            { title: "Energy Boosters", href: "/energy" },
           
        ]
    },
    {
        title: "Ideas",
        subLinks: [
            { title: "Study Hacks", href: "/studyhackspage" },
            { title: "Weekend Plans", href: "/weekend" }
        ]
    },
    {
        title: "AI Companion",
        subLinks: [
            { title: "Chat with AI", href: "/aicompanion" },
            { title: "Personalized Suggestions", href: "/" },
            { title: "Daily Check-ins", href: "/" },
            { title: "Virtual Friend Mode", href: "/" }
        ]
    },
    {
        title: "Community",
        subLinks: [
            { title: "Teen Stories", href: "/teenstoriespage" },
            { title: "Mood Boards", href: "/" },
            { title: "Group Games", href: "/" },
            { title: "Safe Space", href: "/" }
        ]
    },
    { title: "Wellness Hub", href: "/wellnesshub" },
    { title: "About Us", href: "/aboutus" },
    { title: "Contact", href: "/contact" }
];

// Desktop Dropdown
const DesktopDropdown = ({ title, subLinks }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <a href="#" className="flex items-center text-gray-800 hover:text-red-700 transition-colors duration-300 font-medium">
                {title} <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-300" style={{ transform: `rotate(${isOpen ? '180deg' : '0deg'})` }} />
            </a>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden z-20"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {subLinks.map((subLink) => (
                            <a key={subLink.title} href={subLink.href} className="block px-4 py-2 text-gray-800 hover:bg-gray-200 transition-colors duration-200">
                                {subLink.title}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Mobile Dropdown (for sidebar)
const MobileDropdown = ({ title, subLinks, onClose }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="flex flex-col">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center text-2xl font-semibold text-gray-800 py-2"
            >
                {title} <ChevronDown className="ml-2 w-5 h-5 transition-transform duration-300" style={{ transform: `rotate(${isOpen ? '180deg' : '0deg'})` }} />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden text-center"
                    >
                        {subLinks.map((subLink) => (
                            <a
                                key={subLink.title}
                                href={subLink.href}
                                className="block text-lg text-gray-600 hover:text-gray-900 py-1"
                                onClick={onClose}
                            >
                                {subLink.title}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const AppNavbar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const sidebarVariants = {
        hidden: { x: '100%' },
        visible: {
            x: 0,
            transition: {
                type: 'tween',
                ease: 'easeInOut',
                duration: 0.5,
            },
        },
    };

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-100 shadow-md py-2' : 'bg-white py-4'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <a href="/" className="flex items-center space-x-2">
                    <img src={logo} alt="MoodEase Logo" width="190" height="80" className="d-inline-block align-top" />
                </a>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex space-x-6 ms-auto items-center">
                    {navLinks.map((link) => (
                        link.subLinks ? (
                            <DesktopDropdown key={link.title} title={link.title} subLinks={link.subLinks} />
                        ) : (
                            <a key={link.title} href={link.href} className="text-gray-800 hover:text-red-700 transition-colors duration-300 font-medium">
                                {link.title}
                            </a>
                        )
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden text-gray-800"
                >
                    <Menu size={28} />
                </button>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        className="fixed inset-0 bg-white z-[60] p-6 flex flex-col"
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={sidebarVariants}
                    >
                        <div className="flex justify-between items-center mb-12">
                            <a href="/" className="flex items-center space-x-2">
                                <img src="https://placehold.co/190x80/f1ac0b/000000?text=MoodEase+Logo" alt="MoodEase Logo" width="190" height="80" className="d-inline-block align-top" />
                            </a>
                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="text-gray-800"
                            >
                                <X size={28} />
                            </button>
                        </div>
                        <nav className="flex flex-col space-y-4 text-center overflow-y-auto">
                            {navLinks.map((link) => (
                                link.subLinks ? (
                                    <MobileDropdown key={link.title} title={link.title} subLinks={link.subLinks} onClose={() => setIsSidebarOpen(false)} />
                                ) : (
                                    <a
                                        key={link.title}
                                        href={link.href}
                                        className="text-2xl font-semibold text-gray-800"
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        {link.title}
                                    </a>
                                )
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default AppNavbar;
