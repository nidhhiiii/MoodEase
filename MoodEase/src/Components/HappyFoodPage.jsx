import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Leaf,
    Brain,
    Smile,
    Coffee,
    Moon,
    BatteryCharging,
    CloudRain,
    Bed,
    Apple,
    Cookie,
    GlassWater,
    CheckSquare,
    MonitorOff, // Replaced SmartphoneOff
    Vegan,
    Hand,
    Salad,
    Wheat,
    CupSoda, // Replaced Blender
    Soup,
    MessageSquare,
    Utensils,
    Droplet,
    Palette,
    Clock,
    Sunrise,
    BookOpen,
    Wind,
    BarChart,
    ChevronLeft,
    ChevronRight,
    Star
} from 'lucide-react';

// --- Interactive Wellness Tips Carousel ---
const WellnessTipsCarousel = () => {
    const tips = [
        { icon: Droplet, text: "Drink more water than caffeine." },
        { icon: Palette, text: "Add colors to your plate — eat the rainbow!" },
        { icon: Clock, text: "Prep meals mindfully to avoid stress snacking." },
        { icon: Sunrise, text: "Never skip breakfast — your brain needs fuel." },
        { icon: Star, text: "Balance indulgence with nourishment." },
    ];
    const [index, setIndex] = useState(0);

    const changeTip = (direction) => {
        setIndex((prevIndex) => {
            let newIndex = prevIndex + direction;
            if (newIndex < 0) return tips.length - 1;
            if (newIndex >= tips.length) return 0;
            return newIndex;
        });
    };
    
    // Auto-rotate
    useEffect(() => {
        const timer = setTimeout(() => {
            changeTip(1);
        }, 5000); // Change quote every 5 seconds
        return () => clearTimeout(timer);
    }, [index]);

    const Icon = tips[index].icon; 

    return (
        <div className="bg-gray-800 rounded-2xl shadow-lg p-8 relative overflow-hidden">
            <h2 className="text-3xl font-bold text-center mb-8 text-white">Tiny Tips, Big Impact</h2>
            <div className="relative h-32 flex items-center justify-center text-center px-12">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className="absolute w-full flex flex-col items-center"
                    >
                        <Icon className="w-10 h-10 text-yellow-500 mb-4" /> 
                        <p className="text-xl italic text-gray-200">{tips[index].text}</p>
                    </motion.div>
                </AnimatePresence>
            </div>
            <button
                onClick={() => changeTip(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-700 p-2 rounded-full hover:bg-yellow-600 hover:text-gray-900 transition-colors"
            >
                <ChevronLeft />
            </button>
            <button
                onClick={() => changeTip(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-700 p-2 rounded-full hover:bg-yellow-600 hover:text-gray-900 transition-colors"
            >
                <ChevronRight />
            </button>
        </div>
    );
};

// --- Main Happy Food Page Component ---
const HappyFoodPage = () => {
    
    // Helper function to scroll to a section
    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const cardHover = {
        scale: 1.05,
        y: -5,
        boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.3)"
    };

    return (
        <div className="space-y-16 md:space-y-24 pb-16">
            {/* 1. Hero Section */}
            <section className="min-h-[60vh] md:min-h-[70vh] flex items-center justify-center text-center p-4 bg-gradient-to-br from-yellow-100 via-amber-50 to-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-gray-900"
                >
                    <Leaf className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        Eat Happy. <span className="text-yellow-700">Feel Happy.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mt-6">
                        Discover foods that boost your mood, calm your mind, and nourish your body.
                    </p>
                    <motion.button
                        onClick={() => scrollTo('happy-recipes')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-10 bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 shadow-lg transition-all"
                    >
                        Explore Happy Recipes
                    </motion.button>
                </motion.div>
            </section>
            
            <div className="max-w-7xl mx-auto px-4 space-y-16 md:space-y-24">
                {/* 2. The Science of Happy Food */}
                <section className="bg-white text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl -mt-32 relative z-10">
                    <h2 className="text-3xl font-bold text-center mb-4">How Food Affects Your Mood</h2>
                    <p className="text-center text-lg text-gray-700 mb-10 max-w-3xl mx-auto">
                        What you eat directly impacts your emotions. Nutrients like omega-3s, magnesium, and tryptophan help your brain produce ‘happy hormones’ such as serotonin and dopamine.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Brain, title: "Brain Boosters", desc: "Avocados, Nuts, Olive Oil" },
                          { icon: Smile, title: "Mood Lifters", desc: "Berries, Bananas, Dark Chocolate" },
                          { icon: Coffee, title: "Stress Soothers", desc: "Green Tea, Oats, Yogurt" },
                          { icon: Moon, title: "Sleep Helpers", desc: "Chamomile, Warm Milk, Kiwi" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center cursor-pointer"
                            >
                                <item.icon className="w-12 h-12 text-yellow-700 mb-4" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-700">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. Mood-Based Recipe Finder */}
                <section id="happy-recipes">
                    <h2 className="text-3xl font-bold text-center mb-4 text-white">Eat for How You Feel</h2>
                    <p className="text-center text-lg text-gray-400 mb-10 max-w-xl mx-auto">
                        Pick your mood and get the perfect dish!
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                        {[{ icon: Smile, title: "Happy Mood", recipe: "Fresh Fruit Smoothie Bowl", img: "https://placehold.co/400x300/FBBF24/374151?text=Smoothie" },
                          { icon: BatteryCharging, title: "Low Energy", recipe: "Protein Power Wrap", img: "https://placehold.co/400x300/8B5CF6/FFFFFF?text=Wrap" },
                          { icon: CloudRain, title: "Stressed", recipe: "Herbal Calm Tea", img: "https://placehold.co/400x300/34D399/374151?text=Tea" },
                          { icon: Bed, title: "Tired", recipe: "Overnight Oats", img: "https://placehold.co/400x300/60A5FA/FFFFFF?text=Oats" },
                          { icon: Brain, title: "Focused", recipe: "Brain Boost Salad", img: "https://placehold.co/400x300/EC4899/FFFFFF?text=Salad" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col"
                            >
                                <img src={item.img} alt={item.recipe} className="w-full h-40 object-cover" />
                                <div className="p-6 flex flex-col items-center text-center flex-grow">
                                    <item.icon className="w-10 h-10 text-yellow-500 mb-3" />
                                    <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-300 text-xl font-bold mb-4 flex-grow">{item.recipe}</p>
                                    <button className="mt-auto bg-gray-700 text-yellow-500 px-5 py-2 rounded-lg font-bold hover:bg-yellow-600 hover:text-gray-900 transition-colors w-full">
                                        View Recipe
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Quick Mood-Boosting Snacks */}
                <section className="bg-white text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-10">Snack Smart, Feel Great</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {[{ icon: Cookie, title: "Trail Mix" },
                          { icon: Apple, title: "Banana & Peanut Butter" },
                          { icon: Soup, title: "Yogurt & Honey" },
                          { icon: Wheat, title: "Roasted Chickpeas" },
                          { icon: GlassWater, title: "Fruit-Infused Water" }]
                          .map(item => (
                            <motion.div 
                                key={item.title}
                                whileHover={{ scale: 1.1 }}
                                className="text-center"
                            >
                                <div className="bg-gray-100 rounded-2xl p-6 flex items-center justify-center h-40">
                                    <item.icon className="w-16 h-16 text-yellow-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 mt-4">{item.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-lg italic text-gray-600 mt-10">
                        "Small bites, big difference. Choose snacks that stabilize your energy — not spike it."
                    </p>
                </section>

                {/* 5. Nutrition & Mindfulness */}
                <section className="bg-gray-800 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-10 text-white">Mindful Eating Habits</h2>
                    <div className="max-w-2xl mx-auto space-y-4">
                        {[{ icon: Utensils, text: "Eat slowly and chew consciously" },
                          { icon: MonitorOff, text: "Avoid screens during meals" }, // Replaced SmartphoneOff
                          { icon: Palette, text: "Notice textures, aromas, and colors" },
                          { icon: Hand, text: "Express gratitude before eating" },
                          { icon: Vegan, text: "Stop when you feel satisfied, not stuffed" }]
                          .map((item, i) => (
                            <motion.div
                                key={item.text}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-gray-700 p-5 rounded-lg flex items-center space-x-4"
                            >
                                <item.icon className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                                <span className="text-lg text-white">{item.text}</span>
                            </motion.div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-yellow-600 text-gray-900 px-8 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 shadow-lg transition-all"
                        >
                            Try a Mindful Meal Routine
                        </motion.button>
                    </div>
                </section>

                {/* 6. MoodEase’s Recommended Recipes */}
                <section className="bg-white text-gray-900 p-8 md:p-12 rounded-2xl shadow-xl">
                    <h2 className="text-3xl font-bold text-center mb-10">Our Favorite Happy Plates</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{ icon: Salad, title: "The Calm Bowl", desc: "Quinoa, Avocado, Cucumber", img: "https://placehold.co/400x300/A7F3D0/374151?text=Calm+Bowl" },
                          { icon: Wheat, title: "Serotonin Pasta", desc: "Whole grain pasta, spinach", img: "https://placehold.co/400x300/FDE68A/374151?text=Pasta" },
                          { icon: CupSoda, title: "Good Vibes Smoothie", desc: "Banana, oats, honey, cocoa", img: "https://placehold.co/400x300/FBCFE8/374151?text=Smoothie" }, // Replaced Blender
                          { icon: Soup, title: "Balance Soup", desc: "Lentil and veggie mix", img: "https://placehold.co/400x300/FCA5A5/374151?text=Soup" }]
                          .map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={cardHover}
                                className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden flex flex-col"
                            >
                                <img src={item.img} alt={item.title} className="w-full h-48 object-cover" />
                                <div className="p-5 flex flex-col flex-grow">
                                    <item.icon className="w-8 h-8 text-yellow-700 mb-2" />
                                    <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                                    <p className="text-gray-600 mb-4 flex-grow">{item.desc}</p>
                                    <button className="mt-auto w-full bg-gray-900 text-yellow-500 px-5 py-2 rounded-lg font-bold hover:bg-gray-700 transition-colors">
                                        Save Recipe
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 7. AI Nutrition Companion */}
                <section>
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-r from-yellow-700 to-yellow-600 text-gray-900 p-10 rounded-2xl shadow-xl text-center"
                    >
                        <Utensils className="w-16 h-16 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold mb-4">Not Sure What to Eat Today?</h2>
                        <p className="text-lg text-gray-800 max-w-2xl mx-auto mb-8">
                            Let Moodi, your AI companion, suggest meals based on your current mood and goals. Whether you’re anxious, tired, or motivated, Moodi will guide you to foods that match your emotional needs.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-900 text-yellow-500 px-8 py-3 rounded-lg text-lg font-bold hover:bg-black transition-all"
                        >
                            Chat with Moodi 🍽️
                        </motion.button>
                    </motion.div>
                </section>
                
                {/* 8. Wellness Tips Carousel & End Note */}
                <WellnessTipsCarousel />

                <section className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4 italic">"Good food feeds both the body and the soul."</h2>
                    <div className="flex flex-wrap justify-center gap-4 mt-10">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-yellow-600 text-gray-900 px-6 py-3 rounded-lg text-lg font-bold hover:bg-yellow-500 transition-all flex items-center gap-2"
                        >
                            <BookOpen className="w-5 h-5" /> Track Your Meals
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-700 text-yellow-500 px-6 py-3 rounded-lg text-lg font-bold hover:bg-gray-600 transition-all flex items-center gap-2"
                        >
                            <Wind className="w-5 h-5" /> Go to Relaxation
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-700 text-yellow-500 px-6 py-3 rounded-lg text-lg font-bold hover:bg-gray-600 transition-all flex items-center gap-2"
                        >
                            <BarChart className="w-5 h-5" /> Explore Analytics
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
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <HappyFoodPage />
        </div>
    );
}

