import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Leaf,
    Wind,
    Paintbrush,
    Mountain,
    Users,
    Bed,
    Sunrise,
    Palette,
    Home,
    Bike,
    Coffee,
    CheckCircle2,
    MonitorOff,
    Heart,
    Check,
    Music,
    Headphones,
    Moon,
    PartyPopper,
    Utensils,
    Salad,
    CupSoda,
    Timer,
    BookOpen,
    Bot,
    Quote,
    ChevronLeft,
    ChevronRight,
    Zap,
    CalendarDays
} from 'lucide-react';

// --- Calendar Component ---
const Calendar = ({ selectedDate, onDateClick }) => {
    const today = new Date();
    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const handlePrev = () => {
        setMonth((prevMonth) => {
            if (prevMonth === 0) {
                setYear(year - 1);
                return 11;
            }
            return prevMonth - 1;
        });
    };

    const handleNext = () => {
        setMonth((prevMonth) => {
            if (prevMonth === 11) {
                setYear(year + 1);
                return 0;
            }
            return prevMonth + 1;
        });
    };

    const isWeekend = (day) => {
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        return dayOfWeek === 0 || dayOfWeek === 6; // 0 = Sunday, 6 = Saturday
    };
    
    const formatDate = (d) => {
        const date = new Date(year, month, d);
        return date.toISOString().split('T')[0];
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 p-6 rounded-2xl shadow-lg border"
        >
            <div className="flex items-center justify-between mb-4">
                <button
                    onClick={handlePrev}
                    className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h3 className="text-xl font-bold text-yellow-600">
                    {monthNames[month]} {year}
                </h3>
                <button
                    onClick={handleNext}
                    className="p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
            </div>
            <div className="grid grid-cols-7 text-center font-semibold text-gray-500 mb-2">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, index) => (
                    <div key={`${d}-${index}`}>{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const dateStr = formatDate(day);
                    const weekend = isWeekend(day);
                    const selected = selectedDate === dateStr;
                    return (
                        <button
                            key={day}
                            onClick={() => onDateClick(dateStr)}
                            className={`
                                h-10 w-10 flex items-center justify-center rounded-full text-sm transition-all
                                ${weekend ? 'font-bold text-gray-800' : 'text-gray-500'}
                                ${selected ? 'bg-yellow-500 text-white shadow-md' : ''}
                                ${weekend && !selected ? 'bg-yellow-100 hover:bg-yellow-200' : ''}
                                ${!weekend && !selected ? 'hover:bg-gray-200' : ''}
                            `}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
};


// --- Interactive Affirmations Carousel ---
const AffirmationsCarousel = () => {
    const affirmations = [
        "I deserve a weekend filled with peace and joy.",
        "Resting today recharges my strength for tomorrow.",
        "I choose calm, laughter, and gratitude this weekend.",
        "I create moments that nourish my soul.",
    ];
    const [index, setIndex] = useState(0);

    const changeAffirmation = (direction) => {
        setIndex((prevIndex) => {
            let newIndex = prevIndex + direction;
            if (newIndex < 0) return affirmations.length - 1;
            if (newIndex >= affirmations.length) return 0;
            return newIndex;
        });
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            changeAffirmation(1);
        }, 5000); // Change every 5 seconds
        return () => clearTimeout(timer);
    }, [index]);

    return (
        <div className="bg-gray-50 border rounded-2xl shadow-lg p-8 relative overflow-hidden">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Mindful Weekend Mantras</h2>
            <div className="relative h-32 flex items-center justify-center text-center px-12">
                <Quote className="absolute top-0 left-4 w-12 h-12 text-gray-200 opacity-75" />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="absolute w-full"
                    >
                        <p className="text-2xl italic text-gray-600">{affirmations[index]}</p>
                    </motion.div>
                </AnimatePresence>
                <Quote className="absolute bottom-0 right-4 w-12 h-12 text-gray-200 opacity-75" />
            </div>
            <button
                onClick={() => changeAffirmation(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full hover:bg-yellow-500 text-gray-700 hover:text-white transition-colors shadow"
            >
                <ChevronLeft />
            </button>
            <button
                onClick={() => changeAffirmation(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full hover:bg-yellow-500 text-gray-700 hover:text-white transition-colors shadow"
            >
                <ChevronRight />
            </button>
        </div>
    );
};

// --- Main Weekend Plans Page Component ---
const WeekendPlansPage = () => {
    
    const [selectedDate, setSelectedDate] = useState(null);

    // Helper function to scroll to a section
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };
    
    const cardHover = {
        scale: 1.05,
        y: -5,
        boxShadow: "0px 10px 30px -5px rgba(234, 179, 8, 0.2)"
    };

    const moodCards = [
        { icon: Wind, title: "Calm & Cozy", desc: "Journaling, nature walks, candlelight." },
        { icon: Paintbrush, title: "Creative & Inspired", desc: "Painting, DIY crafts, photography." },
        { icon: Mountain, title: "Adventurous", desc: "Hiking, local travel, cycling." },
        { icon: Users, title: "Social & Fun", desc: "Game night, brunch with friends." },
        { icon: Bed, title: "Rest & Recharge", desc: "Meditation, spa day, reading." },
    ];

    const planCards = [
        { icon: Sunrise, title: "Nature Recharge", desc: "Morning walk, picnic, sunset journaling." },
        { icon: Palette, title: "Creative Flow", desc: "Music, art, and a digital detox." },
        { icon: Home, title: "Home Retreat", desc: "Cook healthy meals, watch movies." },
        { icon: Bike, title: "Active Adventure", desc: "Try a new trail, explore your city." },
        { icon: Coffee, title: "Cozy Reset", desc: "Lazy morning and a calm playlist." },
    ];
    
    const recipeCards = [
        { icon: Utensils, title: "Banana Oat Pancakes", desc: "Comfort and energy in one bite." },
        { icon: Salad, title: "Vibrant Salad Bowl", desc: "A light, refreshing meal." },
        { icon: Coffee, title: "Cocoa Calm Latte", desc: "Cozy and soothing." },
        { icon: CupSoda, title: "Berry Smoothie", desc: "Pure happiness in a glass." },
    ];

    return (
        <div className="space-y-16 md:space-y-24 pb-16">
            {/* 1. Hero Section */}
            <section className="h-[60vh] md:h-[70vh] flex items-center justify-center text-center p-4 bg-gradient-to-br from-yellow-200 via-white to-white relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10"
                >
                    <Leaf className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                        Unwind, Explore,
                        <span className="text-yellow-600"> and Recharge.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-6">
                        Your weekend is your time to reset — let’s make it meaningful, fun, and mindful.
                    </p>
                    <motion.button
                        onClick={() => scrollTo('weekend-mood')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-10 bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-600 shadow-lg transition-all flex items-center gap-2 mx-auto"
                    >
                        Plan My Weekend <Leaf className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </section>

            <div className="max-w-7xl mx-auto px-4 space-y-16 md:space-y-24">

                {/* New Calendar Section */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">Select Your Weekend</h2>
                    <p className="text-center text-lg text-gray-600 mb-10 max-w-xl mx-auto">
                        Pick an upcoming weekend date to start planning your activities.
                    </p>
                    <div className="max-w-md mx-auto">
                        <Calendar selectedDate={selectedDate} onDateClick={setSelectedDate} />
                        {selectedDate && (
                            <motion.p 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center text-lg text-yellow-700 font-semibold mt-4"
                            >
                                Planning for: {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            </motion.p>
                        )}
                    </div>
                </section>

                {/* 2. Choose Your Weekend Mood */}
                <section id="weekend-mood">
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">How Do You Feel This Weekend?</h2>
                    <p className="text-center text-lg text-gray-600 mb-10 max-w-xl mx-auto">
                        Pick your vibe and we’ll suggest perfect activities.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {moodCards.map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-gray-50 border rounded-2xl shadow-lg overflow-hidden flex flex-col items-center text-center p-6 cursor-pointer"
                            >
                                <div className="bg-yellow-100 p-4 rounded-full mb-4">
                                    <item.icon className="w-10 h-10 text-yellow-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>
                
                {/* 3. Curated Weekend Plans */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">MoodEase Weekend Ideas</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {planCards.slice(0, 3).map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-gray-50 border rounded-2xl shadow-lg overflow-hidden flex flex-col"
                            >
                                <div className="bg-yellow-100 h-40 flex items-center justify-center">
                                    <item.icon className="w-16 h-16 text-yellow-600" />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 mb-4 flex-grow">{item.desc}</p>
                                    <button className="mt-auto bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors w-full">
                                        Add to My Weekend
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8 lg:w-2/3 lg:mx-auto">
                        {planCards.slice(3, 5).map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-gray-50 border rounded-2xl shadow-lg overflow-hidden flex flex-col"
                            >
                                <div className="bg-yellow-100 h-40 flex items-center justify-center">
                                    <item.icon className="w-16 h-16 text-yellow-600" />
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 mb-4 flex-grow">{item.desc}</p>
                                    <button className="mt-auto bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors w-full">
                                        Add to My Weekend
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Wellness & Balance Tips */}
                <section className="bg-gray-50 text-gray-800 p-8 md:p-12 rounded-2xl shadow-xl border">
                    <h2 className="text-3xl font-bold text-center mb-10">Build Your Perfect Balance</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                        {[{ icon: CheckCircle2, title: "Rest Without Guilt", desc: "Rest is productive. Give yourself permission to pause." },
                          { icon: MonitorOff, title: "Disconnect to Reconnect", desc: "Unplug from screens and connect with real moments." },
                          { icon: Heart, title: "Do Something You Love", desc: "Joy is the best energy source." }]
                          .map(item => (
                            <div key={item.title} className="text-center">
                                <item.icon className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white rounded-xl p-6 max-w-lg mx-auto border shadow-inner">
                        <h4 className="text-xl font-semibold text-center text-gray-800 mb-4">Weekend Reset Checklist</h4>
                        <ul className="space-y-2">
                            {["Sleep 8 hours", "Drink 2L of water", "Step outside", "Express gratitude", "Plan a small joy"].map(item => (
                                <li key={item} className="flex items-center text-gray-700">
                                    <Check className="w-5 h-5 text-green-500 mr-3" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 5. Weekend Playlists */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">Soundtrack Your Weekend</h2>
                    <p className="text-center text-lg text-gray-600 mb-10">Music that matches your weekend energy.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Headphones, title: "Chill & Slow Beats" },
                          { icon: Sunrise, title: "Morning Motivation" },
                          { icon: Moon, title: "Night Calm" },
                          { icon: PartyPopper, title: "Feel-Good Vibes" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-gray-50 border p-6 rounded-2xl shadow-lg flex items-center space-x-4 cursor-pointer"
                            >
                                <item.icon className="w-10 h-10 text-yellow-600 flex-shrink-0" />
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 6. Food & Mood Corner */}
                <section className="bg-yellow-50 text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl border border-yellow-200">
                    <h2 className="text-3xl font-bold text-center mb-4 text-yellow-800">Food & Mood Corner</h2>
                    <p className="text-center text-lg text-yellow-700 mb-10">Simple, healthy, and mood-lifting recipes for the perfect weekend.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recipeCards.map(item => (
                            <motion.div 
                                key={item.title}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-2xl shadow-lg p-6 text-center border"
                            >
                                <item.icon className="w-12 h-12 text-yellow-700 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                                <button className="text-yellow-700 font-bold hover:text-yellow-600">View Recipe</button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 7. Relaxation Activities */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Unplug & Reset</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div whileHover={{ y: -5 }} className="bg-gray-50 border p-8 rounded-2xl shadow-lg">
                            <Wind className="w-10 h-10 text-yellow-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">3-Min Breathing Exercise</h3>
                            <p className="text-gray-600 mb-4">A quick recharge to calm your mind.</p>
                            <button className="bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors">
                                Start Breathing
                            </button>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="bg-gray-50 border p-8 rounded-2xl shadow-lg">
                            <BookOpen className="w-10 h-10 text-yellow-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Quick Journaling</h3>
                            <ul className="text-gray-600 list-disc list-inside space-y-1">
                                <li>What was the best part of this week?</li>
                                <li>What are you grateful for right now?</li>
                            </ul>
                        </motion.div>
                    </div>
                </section>
                
                {/* 8. AI Weekend Planner */}
                <section>
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-white p-10 rounded-2xl shadow-xl text-center"
                    >
                        <Bot className="w-16 h-16 mx-auto mb-4 text-gray-800" />
                        <h2 className="text-3xl font-bold mb-4 text-gray-900">Let Moodi Plan Your Perfect Weekend</h2>
                        <p className="text-lg text-gray-800 max-w-2xl mx-auto mb-8">
                            Your AI companion curates weekend routines that match your mood, energy level, and goals.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 text-yellow-400 px-8 py-3 rounded-lg text-lg font-bold hover:bg-black transition-all flex items-center gap-2 mx-auto"
                        >
                            Chat with Moodi <Bot className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </section>
                
                {/* 9. Weekend Affirmations */}
                <AffirmationsCarousel />

                {/* 10. End Note / CTA */}
                <section className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 italic">"Weekends aren’t for escaping life — they’re for returning to yourself."</h2>
                    <div className="flex flex-wrap justify-center gap-4 mt-10">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg text-lg font-bold hover:bg-yellow-600 transition-all flex items-center gap-2"
                        >
                            <Leaf className="w-5 h-5" /> Plan My Next Weekend
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-200 text-yellow-700 px-6 py-3 rounded-lg text-lg font-bold hover:bg-gray-300 transition-all flex items-center gap-2"
                        >
                            <Wind className="w-5 h-5" /> Relaxation
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-200 text-yellow-700 px-6 py-3 rounded-lg text-lg font-bold hover:bg-gray-300 transition-all flex items-center gap-2"
                        >
                            <Zap className="w-5 h-5" /> Energy Booster
                        </motion.button>
                    </div>
                </section>
            </div>
        </div>
    );
};

// --- Main App ---
export default function App() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
            <WeekendPlansPage />
        </div>
    );
}

