import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Sunrise,
    Zap,
    Bed,
    Utensils,
    Brain,
    Droplet,
    Leaf,
    Cookie, // For nuts
    Apple, // For bananas
    Salad, // For berries
    Wheat, // For protein
    GlassWater,
    Coffee, // For Green Tea
    CupSoda, // For Smoothie
    Wind,
    Move,
    Music,
    Sun,
    Clock,
    Check,
    Puzzle,
    BookOpen,
    MessageSquare,
    Bot,
    Quote,
    ChevronLeft,
    ChevronRight,
    BarChart
} from 'lucide-react';

// --- Interactive Breathing Exercise ---
const BreathingExercise = () => {
    const [phase, setPhase] = useState('Inhale');
    const [key, setKey] = useState(0);

    const phases = {
        'Inhale': { duration: 4, next: 'Exhale', text: 'Breathe In...' },
        'Exhale': { duration: 6, next: 'Inhale', text: 'Breathe Out...' },
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setPhase(phases[phase].next);
            setKey(prevKey => prevKey + 1); // Reset animation key
        }, phases[phase].duration * 1000);

        return () => clearTimeout(timer);
    }, [phase, key]);

    const { duration, text } = phases[phase];

    return (
        <motion.div 
            whileHover={{ scale: 1.03 }}
            className="bg-white shadow-xl p-6 rounded-2xl flex flex-col items-center justify-center h-64 text-center"
        >
            <motion.div
                key={key}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: duration, ease: "easeInOut", repeat: Infinity }}
                className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center"
            >
                <Wind className="w-12 h-12 text-white" />
            </motion.div>
            <motion.p 
                key={text}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl font-semibold text-gray-900 mt-6"
            >
                {text}
            </motion.p>
            <p className="text-gray-500">2-Minute Exercise</p>
        </motion.div>
    );
};

// --- Interactive Affirmations Carousel ---
const AffirmationsCarousel = () => {
    const affirmations = [
        "My energy flows where my focus goes.",
        "I am full of light, strength, and clarity.",
        "Each breath restores my power.",
        "I choose balance over burnout.",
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
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl shadow-lg p-8 relative overflow-hidden">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Power Thoughts to Recharge You</h2>
            <div className="relative h-32 flex items-center justify-center text-center px-12">
                <Quote className="absolute top-0 left-4 w-12 h-12 text-yellow-200 opacity-75" />
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                        className="absolute w-full"
                    >
                        <p className="text-2xl italic text-gray-700">{affirmations[index]}</p>
                    </motion.div>
                </AnimatePresence>
                <Quote className="absolute bottom-0 right-4 w-12 h-12 text-yellow-200 opacity-75" />
            </div>
            <button
                onClick={() => changeAffirmation(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full hover:bg-yellow-500 hover:text-white text-yellow-600 transition-colors shadow"
            >
                <ChevronLeft />
            </button>
            <button
                onClick={() => changeAffirmation(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full hover:bg-yellow-500 hover:text-white text-yellow-600 transition-colors shadow"
            >
                <ChevronRight />
            </button>
        </div>
    );
};

// --- Main Energy Booster Page Component ---
const EnergyBoosterPage = () => {
    
    // Helper function to scroll to a section
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const cardHover = {
        scale: 1.05,
        y: -5,
        boxShadow: "0px 10px 30px -5px rgba(234, 179, 8, 0.2)"
    };

    return (
        <div className="space-y-16 md:space-y-24 pb-16">
            {/* 1. Hero Section */}
            <section className="h-[60vh] md:h-[70vh] flex items-center justify-center text-center p-4 bg-gradient-to-br from-yellow-100 via-white to-white relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10"
                >
                    <Sunrise className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Recharge. Refocus.
                        <span className="text-yellow-600"> Reignite.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mt-6">
                        Discover quick and natural ways to restore your energy and stay motivated all day long.
                    </p>
                    <motion.button
                        onClick={() => scrollTo('recharge-activities')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-10 bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-600 shadow-lg transition-all flex items-center gap-2 mx-auto"
                    >
                        Boost My Energy <Zap className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </section>

            <div id="recharge-activities" className="max-w-7xl mx-auto px-4 space-y-16 md:space-y-24">
                {/* 2. The Science of Energy */}
                <section className="bg-gray-50 text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-4">What Drains & Sustains Your Energy</h2>
                    <p className="text-center text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
                        Your energy isn’t just physical — it’s emotional and mental too. Sleep, hydration, nutrition, and stress levels all shape how vibrant you feel.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Bed, title: "Lack of Sleep", desc: "Low focus, mood swings." },
                          { icon: Utensils, title: "Poor Diet", desc: "Sudden energy crashes." },
                          { icon: Brain, title: "Overthinking", desc: "Mental fatigue." },
                          { icon: Sun, title: "Hydration & Sunlight", desc: "Natural energy enhancers." }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={{ y: -5 }}
                                className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center border border-gray-100"
                            >
                                <item.icon className="w-12 h-12 text-yellow-600 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-lg italic text-yellow-700 mt-10">
                        Balance is the secret fuel for lasting energy.
                    </p>
                </section>

                {/* 3. Energy-Boosting Foods */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">Fuel Your Day Right</h2>
                    <p className="text-center text-lg text-gray-600 mb-10 max-w-xl mx-auto">
                        The right foods can keep your mind sharp and your body alert — no caffeine overload needed.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {[{ icon: Cookie, title: "Nuts & Seeds", desc: "Magnesium for power." },
                          { icon: Apple, title: "Bananas", desc: "Natural sugar for uplift." },
                          { icon: Salad, title: "Berries", desc: "Antioxidants for clarity." },
                          { icon: Wheat, title: "Lean Protein", desc: "Stable energy release." },
                          { icon: Leaf, title: "Green Leafy Veggies", desc: "Oxygen boost for cells." }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col items-center text-center p-6 border border-gray-100"
                            >
                                <div className="bg-yellow-100 p-4 rounded-full mb-4">
                                    <item.icon className="w-10 h-10 text-yellow-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Energizing Drinks */}
                <section className="bg-yellow-500 text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-10">Sip Your Way to Strength</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: GlassWater, title: "Lemon Water" },
                          { icon: Coffee, title: "Green Tea" },
                          { icon: CupSoda, title: "Smoothie Mix" },
                          { icon: Wind, title: "Mint & Ginger Infusion" }]
                          .map(item => (
                            <motion.div 
                                key={item.title}
                                whileHover={{ scale: 1.1 }}
                                className="text-center"
                            >
                                <div className="bg-yellow-100 rounded-2xl p-6 flex items-center justify-center h-40">
                                    <item.icon className="w-16 h-16 text-yellow-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mt-4">{item.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-lg italic text-gray-800 mt-10">
                        "Replace one cup of coffee with a natural energy drink today!"
                    </p>
                </section>

                {/* 5. Quick Recharge Activities */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">Recharge in 5 Minutes</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <BreathingExercise />
                        <motion.div whileHover={{ scale: 1.03 }} className="bg-white shadow-xl p-6 rounded-2xl flex flex-col items-center text-center h-64 justify-center">
                            <Move className="w-12 h-12 text-yellow-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Stretch & Move</h3>
                            <p className="text-gray-600 mb-4">3-min body stretch.</p>
                            <button className="mt-auto bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors">
                                Start Stretching
                            </button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.03 }} className="bg-white shadow-xl p-6 rounded-2xl flex flex-col items-center text-center h-64 justify-center">
                            <Music className="w-12 h-12 text-yellow-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Energy Playlist</h3>
                            <p className="text-gray-600 mb-4">Curated high-vibe music.</p>
                            <button className="mt-auto bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors">
                                Play Music
                            </button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.03 }} className="bg-white shadow-xl p-6 rounded-2xl flex flex-col items-center text-center h-64 justify-center">
                            <Sun className="w-12 h-12 text-yellow-600 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Step into Sunlight</h3>
                            <p className="text-gray-600 mb-4">Get a natural Vitamin D boost.</p>
                            <button className="mt-auto bg-gray-200 text-yellow-700 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 hover:text-white transition-colors">
                                Go Outside
                            </button>
                        </motion.div>
                    </div>
                </section>

                {/* 6. Daily Energy Routine */}
                <section className="bg-gray-50 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">Create Your Power Schedule</h2>
                    <p className="text-center text-lg text-gray-600 mb-10">Consistency beats caffeine.</p>
                    <div className="max-w-2xl mx-auto space-y-4">
                        {[{ icon: Sunrise, text: "Morning: Drink water + light movement." },
                          { icon: Clock, text: "Mid-Morning: Snack on nuts or fruit." },
                          { icon: Move, text: "Afternoon: 5-min movement break." },
                          { icon: Bed, text: "Evening: Screen-free unwind." }]
                          .map((item, i) => (
                            <motion.div
                                key={item.text}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white p-5 rounded-lg flex items-center space-x-4 shadow"
                            >
                                <item.icon className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                                <span className="text-lg text-gray-800">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <motion.button
                            onClick={() => scrollTo('ai-coach')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-600 shadow-lg transition-all"
                        >
                            Customize My Routine
                        </motion.button>
                    </div>
                </section>
                
                {/* 7. Mental Energy Boosters */}
                <section className="bg-white text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-10">Energize Your Mind</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Puzzle, title: "Solve a puzzle" },
                          { icon: Leaf, title: "Positive thought" },
                          { icon: BookOpen, title: "Read something" },
                          { icon: MessageSquare, title: "Talk to a friend" }]
                          .map(item => (
                            <motion.div 
                                key={item.title}
                                whileHover={{ scale: 1.1 }}
                                className="text-center bg-gray-100 p-6 rounded-2xl"
                            >
                                <item.icon className="w-12 h-12 text-yellow-700 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-xl italic text-gray-600 mt-10">
                        "A recharged mind powers everything else."
                    </p>
                </section>
                
                {/* 8. AI Energy Coach */}
                <section id="ai-coach">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 p-10 rounded-2xl shadow-xl text-center"
                    >
                        <Bot className="w-16 h-16 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold mb-4">Meet Moodi — Your AI Energy Coach</h2>
                        <p className="text-lg text-gray-800 max-w-2xl mx-auto mb-8">
                            Moodi helps you identify why you feel drained and gives you personalized routines, food tips, and affirmations to regain your spark.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 text-yellow-500 px-8 py-3 rounded-lg text-lg font-bold hover:bg-black transition-all flex items-center gap-2 mx-auto"
                        >
                            Chat with Moodi <Zap className="w-5 h-5" />
                        </motion.button>
                    </motion.div>
                </section>
                
                {/* 9. Positive Affirmations Carousel */}
                <AffirmationsCarousel />

                {/* 10. End Note / CTA */}
                <section className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 italic">"Energy is the currency of life — spend it wisely and recharge often."</h2>
                    <div className="flex flex-wrap justify-center gap-4 mt-10">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-200 text-yellow-700 px-6 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 hover:text-gray-900 transition-all flex items-center gap-2"
                        >
                            <Wind className="w-5 h-5" /> Explore Relaxation
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-200 text-yellow-700 px-6 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 hover:text-gray-900 transition-all flex items-center gap-2"
                        >
                            <Utensils className="w-5 h-5" /> Check Happy Food
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-200 text-yellow-700 px-6 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 hover:text-gray-900 transition-all flex items-center gap-2"
                        >
                            <BarChart className="w-5 h-5" /> View Mood Analytics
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
        <div className="min-h-screen bg-white text-gray-900 font-sans">
            <EnergyBoosterPage />
        </div>
    );
}

