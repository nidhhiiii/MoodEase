import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Play, 
    Wind, 
    Waves, 
    Flame, 
    Music, 
    Brain, 
    Bed, 
    Sunrise, 
    CloudRain, 
    Leaf, 
    MessageSquare, 
    ChevronLeft, 
    ChevronRight,
    Move,
    Star,
    UserCheck,
    Heart,
    ZapOff,
    Droplet,
    Footprints,
    BookOpen,
    BedDouble,
    MessageCircle
} from 'lucide-react';




// --- Interactive Breathing Timer ---
const BreathingTimer = () => {
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale
    const [key, setKey] = useState(0); // Used to reset animation

    const phases = {
        'Inhale': { duration: 4000, next: 'Hold', text: 'Breathe In...' },
        'Hold': { duration: 4000, next: 'Exhale', text: 'Hold...' },
        'Exhale': { duration: 6000, next: 'Inhale', text: 'Breathe Out...' },
    };

    useEffect(() => {
        if (!isActive) return;

        const timer = setTimeout(() => {
            setPhase(phases[phase].next);
            setKey(prevKey => prevKey + 1); // Reset animation key
        }, phases[phase].duration);

        return () => clearTimeout(timer);
    }, [isActive, phase, key]);

    const toggleActive = () => {
        setIsActive(!isActive);
        setPhase('Inhale'); // Reset to start
        setKey(prevKey => prevKey + 1);
    };
    
    const { duration, text } = phases[phase];

    return (
        <div className="bg-gray-800 p-6 rounded-2xl flex flex-col items-center justify-center h-64 shadow-lg">
            <motion.div
                key={key}
                animate={isActive ? { scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] } : {}}
                transition={isActive ? { duration: duration / 1000, ease: "easeInOut", repeat: Infinity } : {}}
                className="w-32 h-32 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center"
            />
            <motion.p 
                key={text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl font-semibold text-white mt-6"
            >
                {isActive ? text : "4-4-6 Breathing"}
            </motion.p>
            <button
                onClick={toggleActive}
                className="mt-4 bg-yellow-600 text-gray-900 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 transition-colors"
            >
                {isActive ? 'Stop' : 'Start'}
            </button>
        </div>
    );
};

// --- Interactive Quote Carousel ---
const QuoteCarousel = () => {
    const quotes = [
        { text: "You can’t calm the storm, but you can calm yourself.", author: "Unknown" },
        { text: "Peace begins with a deep breath.", author: "Unknown" },
        { text: "Rest is not a reward, it’s a requirement.", author: "Unknown" },
        { text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIndex((prevIndex) => (prevIndex + 1) % quotes.length);
        }, 5000); // Change quote every 5 seconds
        return () => clearTimeout(timer);
    }, [index, quotes.length]);

    return (
        <div className="relative h-48 flex items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="absolute"
                >
                    <p className="text-2xl italic text-gray-200">"{quotes[index].text}"</p>
                    <p className="text-yellow-500 mt-2">— {quotes[index].author}</p>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

// --- Main Relaxation Page Component ---
const RelaxationPage = () => {
    
    // Helper function to scroll to a section
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="space-y-16 md:space-y-24">
            {/* 1. Hero Section */}
            <section className="h-[60vh] md:h-[70vh] flex items-center justify-center text-center p-4 bg-gradient-to-br from-yellow-900 via-gray-900 to-gray-900">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        Breathe In Peace.
                        <br />
                        <span className="text-yellow-500">Breathe Out Stress.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mt-6">
                        Discover guided meditations, calming sounds, and mindful activities that help you find inner balance.
                    </p>
                    <motion.button
                        onClick={() => scrollTo('relaxation-tools')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-10 bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 shadow-lg transition-all"
                    >
                        Start Relaxing Now
                    </motion.button>
                </motion.div>
            </section>

            <div id="relaxation-tools" className="max-w-7xl mx-auto px-4 space-y-16 md:space-y-24">
                {/* 2. Guided Meditation Library */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-white">Relax Your Mind</h2>
                    <p className="text-center text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                        Choose from short or long guided meditations designed for focus, relaxation, sleep, and stress relief.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Sunrise, title: "Morning Calm", time: "5 mins" },
                          { icon: Brain, title: "Deep Relaxation", time: "10 mins" },
                          { icon: Bed, title: "Sleep Serenity", time: "15 mins" },
                          { icon: Wind, title: "Mindful Breathing", time: "3 mins" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center cursor-pointer"
                            >
                                <item.icon className="w-12 h-12 text-yellow-500 mb-4" />
                                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400 mb-4">{item.time}</p>
                                <button className="bg-gray-700 text-yellow-500 p-3 rounded-full hover:bg-yellow-600 hover:text-gray-900 transition-colors">
                                    <Play className="w-6 h-6" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. Calming Sounds & Music */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-white">Sounds That Soothe</h2>
                    <p className="text-center text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                        Tune in to ambient sounds and gentle music to help you focus, relax, or drift off to sleep.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: CloudRain, title: "Rain & Nature" },
                          { icon: Waves, title: "Ocean Waves" },
                          { icon: Flame, title: "Campfire Crackle" },
                          { icon: Music, title: "Soft Lo-Fi Beats" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center cursor-pointer"
                            >
                                <item.icon className="w-12 h-12 text-yellow-500 mb-4" />
                                <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                                <button className="bg-gray-700 text-yellow-500 p-3 rounded-full hover:bg-yellow-600 hover:text-gray-900 transition-colors">
                                    <Play className="w-6 h-6" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Quick Relaxation Activities */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-white">5-Minute Reset</h2>
                    <p className="text-center text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                        Feeling overwhelmed? Take a short break to reset your mind and body with these quick activities.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <BreathingTimer />
                        <motion.div whileHover={{ scale: 1.03 }} className="bg-gray-800 p-6 rounded-2xl flex flex-col items-center text-center shadow-lg h-64 justify-center">
                            <Move className="w-12 h-12 text-yellow-500 mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-4">Quick Stretches</h3>
                            <p className="text-gray-400 mb-4">Release neck & shoulder tension.</p>
                            <button className="mt-4 bg-gray-700 text-yellow-500 px-6 py-2 rounded-lg font-bold hover:bg-yellow-600 hover:text-gray-900 transition-colors">
                                Start Activity
                            </button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.03 }} className="bg-gray-800 p-6 rounded-2xl flex flex-col items-center text-center shadow-lg h-64 justify-center">
                            <Star className="w-12 h-12 text-yellow-500 mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-4">Focus Break</h3>
                            <p className="text-gray-400 mb-4">A simple mindfulness puzzle.</p>
                            <button className="mt-4 bg-gray-700 text-yellow-500 px-6 py-2 rounded-lg font-bold hover:bg-yellow-600 hover:text-gray-900 transition-colors">
                                Start Activity
                            </button>
                        </motion.div>
                    </div>
                </section>

                {/* 5. Mindfulness Exercises */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-4 text-white">Center Yourself</h2>
                    <p className="text-center text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                        Practice mindfulness with these simple, text-guided exercises to ground you in the present moment.
                    </p>
                    <div className="space-y-6">
                        {[{ icon: UserCheck, title: "Body Scan Relaxation", desc: "Gently bring awareness to each part of your body, from your toes to your head." },
                          { icon: Heart, title: "Gratitude Reflection", desc: "Take 3 minutes to write down three things you are genuinely grateful for, big or small." },
                          { icon: ZapOff, title: "Letting Go of Tension", desc: "As you breathe in, notice tension. As you breathe out, visualize it leaving your body." }]
                          .map(item => (
                            <motion.div 
                                key={item.title}
                                whileHover={{ x: 5 }}
                                className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-start space-x-6"
                            >
                                <div className="flex-shrink-0 bg-gray-700 p-3 rounded-full">
                                    <item.icon className="w-8 h-8 text-yellow-500" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 6. Tips for Daily Calm */}
                <section>
                    <h2 className="text-3xl font-bold text-center mb-10 text-white">Habits That Bring Peace</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[{ icon: Sunrise, text: "Start mornings phone-free" },
                          { icon: Droplet, text: "Stay hydrated" },
                          { icon: Footprints, text: "Take mindful walks" },
                          { icon: BookOpen, text: "Journal your thoughts" },
                          { icon: BedDouble, text: "Sleep with intention" },
                          { icon: MessageCircle, text: "Talk to someone" }]
                          .map(item => (
                            <motion.div 
                                key={item.text}
                                whileHover={{ scale: 1.05 }}
                                className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center"
                            >
                                <item.icon className="w-10 h-10 text-yellow-500 mb-4" />
                                <p className="text-lg font-semibold text-white">{item.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 7. AI Relaxation Companion */}
                <section>
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-r from-yellow-700 to-yellow-600 text-gray-900 p-10 rounded-2xl shadow-xl text-center"
                    >
                        <MessageSquare className="w-16 h-16 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold mb-4">Need a Personalized Calm Routine?</h2>
                        <p className="text-lg text-gray-800 max-w-xl mx-auto mb-8">
                            Chat with Moodi, your AI relaxation guide, to get custom breathing exercises, music suggestions, and mindfulness practices.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 text-yellow-500 px-8 py-3 rounded-lg text-lg font-bold hover:bg-black transition-all"
                        >
                            Chat with Moodi
                        </motion.button>
                    </motion.div>
                </section>

                {/* 8. Inspirational Quote Carousel */}
                <section className="bg-gray-800 rounded-2xl shadow-lg p-8">
                    <QuoteCarousel />
                </section>

                {/* 9. End Note / CTA */}
                <section className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Take a moment to just be.</h2>
                    <p className="text-xl text-yellow-500 mb-8">You deserve peace.</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gray-700 text-yellow-500 px-8 py-3 rounded-lg text-lg font-bold hover:bg-gray-600 transition-all"
                    >
                        Back to My Mood Journal
                    </motion.button>
                </section>
            </div>
        </div>
    );
};

// --- Main App ---
export default function App() {
    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <RelaxationPage />
        </div>
    );
}

