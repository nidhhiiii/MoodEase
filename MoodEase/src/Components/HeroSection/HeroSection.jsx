import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Smile, Bot, Sparkles, Box, Music, ChevronLeft, ChevronRight, Puzzle, Zap, Users, Pause, Play, Volume2, VolumeX, Handshake } from 'lucide-react';


function App() {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentStoryIndex((prev) => (prev + 1) % 3);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentStoryIndex((prev) => (prev - 1 + 3) % 3);
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans overflow-x-hidden">
      <HeroSection />
      <HowWeHelpSection />
      <RealStoriesSection currentStoryIndex={currentStoryIndex} direction={direction} handlePrev={handlePrev} handleNext={handleNext} />
      <TheMoodEaseJourneySection />
      <CampaignsSection />
      <NewsletterSignup />
      <Footer />
    </div>
  );
}

// Hero Section
const HeroSection = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
  };
  
  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center text-center p-6 md:p-12">
      <div className="absolute inset-0 overflow-hidden">
        <motion.video
          className="w-full h-full object-cover"
          src="https://videos.pexels.com/video-files/8441312/8441312-uhd_2560_1440_25fps.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{ y }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <motion.div 
        className="relative z-10 text-white"
        initial="hidden"
        animate="visible"
        variants={heroVariants}
      >
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Find your balance. Feel understood.</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          MoodEase is your personal space to track your feelings, explore fun activities,
          and chat with an AI companion who gets it.
        </p>
        <motion.a 
          href="#" 
          className="px-8 py-4 bg-yellow-400 text-gray-900 font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          whileHover={{ scale: 1.05 }}
        >
          Explore Your Mood
        </motion.a>
      </motion.div>
    </section>
  );
};

// How We Help
const HowWeHelpSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
  const helpItems = [
    { icon: <Smile size={40} className="text-purple-600" />, title: 'Track Your Feelings', description: 'Log your moods in a fun and easy way.' },
    { icon: <Bot size={40} className="text-purple-600" />, title: 'Chat with Aura', description: 'Your AI companion is always here to listen.' },
    { icon: <Sparkles size={40} className="text-purple-600" />, title: 'Discover Activities', description: 'We suggest things to do that match your mood.' },
    { icon: <Puzzle size={40} className="text-purple-600" />, title: 'Build Healthy Habits', description: 'Small daily actions that boost well-being.' },
    { icon: <Users size={40} className="text-purple-600" />, title: 'Connect with a Community', description: 'Share your journey in a safe space.' },
    { icon: <Zap size={40} className="text-purple-600" />, title: 'Personalized Insights', description: 'Get weekly mood reports and insights.' },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
  };

  return (
    <section ref={ref} className="py-20 bg-gray-50 text-center px-6">
      <h2 className="text-4xl font-bold text-gray-900 mb-2">How MoodEase Helps You</h2>
      <p className="text-lg text-gray-600 mb-12">We’re not just a mood tracker. We're your toolkit.</p>
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {helpItems.map((item, index) => (
          <motion.div 
            className="p-6 bg-white rounded-2xl shadow-md border border-gray-200" 
            key={index} 
            variants={cardVariants}
            custom={index}
          >
            <div className="flex items-center justify-center mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-gray-500">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

// Real Stories
const RealStoriesSection = ({ currentStoryIndex, direction, handlePrev, handleNext }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  
  useEffect(() => {
    if (videoRef.current) {
        if (isPlaying) videoRef.current.play();
        else videoRef.current.pause();
    }
  }, [isPlaying, currentStoryIndex]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error("Video playback prevented:", error);
        });
      }
    }
  }, [currentStoryIndex]);

  const stories = [
    { video: "https://videos.pexels.com/video-files/6509626/6509626-uhd_2560_1440_30fps.mp4", title: "Lara's Journey", text: "I feel more in control of my emotions.", name: "Lara, 17" },
    { video: "https://videos.pexels.com/video-files/2795749/2795749-uhd_2560_1440_25fps.mp4", title: "Ben's Confidence", text: "Aura gave me tips for stress management.", name: "Ben, 16" },
    { video: "https://videos.pexels.com/video-files/852415/852415-hd_1280_720_24fps.mp4", title: "Chloe's Escape", text: "Creative activities are my favorite part.", name: "Chloe, 15" },
  ];
  
  const togglePlayPause = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const currentStory = stories[currentStoryIndex];
  
  const carouselVariants = {
    enter: (direction) => ({ x: direction > 0 ? 1000 : -1000, opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction) => ({ zIndex: 0, x: direction < 0 ? 1000 : -1000, opacity: 0 }),
  };

  return (
    <section ref={ref} className="py-20 bg-gray-100 text-center px-6">
      <h2 className="text-4xl font-bold text-gray-900 mb-2">Real Stories</h2>
      <p className="text-lg text-gray-600 mb-12">Hear from other young people on their wellness journey.</p>
      <div className="relative stories-carousel max-w-3xl mx-auto">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
              className="w-full h-96 relative rounded-2xl overflow-hidden shadow-lg"
              key={currentStoryIndex}
              custom={direction}
              variants={carouselVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
              <video ref={videoRef} src={currentStory.video} className="w-full h-full object-cover" autoPlay loop muted={isMuted}></video>
              <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <div className="flex justify-between items-center text-white mb-2">
                      <div className="flex space-x-2">
                          <button onClick={togglePlayPause} className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors">{isPlaying ? <Pause size={20} /> : <Play size={20} />}</button>
                          <button onClick={toggleMute} className="p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors">{isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
                      </div>
                  </div>
                  <h3 className="text-3xl font-bold mb-1 text-white">{currentStory.title}</h3>
                  <p className="text-xl italic text-gray-200">"{currentStory.text}"</p>
                  <strong className="text-gray-300 mt-2">- {currentStory.name}</strong>
              </div>
          </motion.div>
        </AnimatePresence>
        
        <button onClick={handlePrev} className="absolute top-1/2 left-4 transform -translate-y-1/2 p-3 bg-white/30 rounded-full hover:bg-white/50 transition-colors text-white z-20">
            <ChevronLeft size={24} />
        </button>
        <button onClick={handleNext} className="absolute top-1/2 right-4 transform -translate-y-1/2 p-3 bg-white/30 rounded-full hover:bg-white/50 transition-colors text-white z-20">
            <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

// Journey Section
const TheMoodEaseJourneySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
  const journeySteps = [
    { title: "Log Your Mood", description: "Pick an emoji and quick note.", icon: <Smile size={40} className="text-white" /> },
    { title: "Get Boosts", description: "We suggest fun activities.", icon: <Music size={40} className="text-white" /> },
    { title: "Chat with Aura", description: "Talk with our AI companion.", icon: <Bot size={40} className="text-white" /> },
    { title: "See Progress", description: "View your journey with analytics.", icon: <Box size={40} className="text-white" /> },
    { title: "Find Community", description: "Join a safe teen community.", icon: <Users size={40} className="text-white" /> },
    { title: "Build Toolkit", description: "Explore self-care techniques.", icon: <Handshake size={40} className="text-white" /> },
  ];
  
  const stepVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
  };

  return (
    <section ref={ref} className="py-20 bg-white text-center px-6">
      <h2 className="text-4xl font-bold text-gray-900 mb-2">The MoodEase Journey</h2>
      <div className="max-w-4xl mx-auto mb-12">
        <p className="text-lg text-gray-600">A simple path to a happier mind.</p>
      </div>
      <motion.div 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {journeySteps.map((step, index) => (
          <motion.div 
            className="p-6 bg-gray-800 rounded-2xl shadow-md border border-gray-700 text-white" 
            key={index} 
            variants={stepVariants}
            custom={index}
          >
            <div className="flex items-center justify-center mb-4">{step.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-400">{step.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

// Campaigns
const CampaignsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
    const sectionVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
    };

    return (
        <motion.section 
            ref={ref} 
            className="py-20 bg-yellow-400 text-center px-6"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={sectionVariants}
        >
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Youth-Powered Advocacy</h2>
            <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">Join our campaigns to support youth mental health and make a real impact in the world.</p>
            <a href="#" className="px-8 py-4 bg-gray-900 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
                Get Involved
            </a>
        </motion.section>
    );
};

// Newsletter
const NewsletterSignup = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    };

    return (
        <motion.section 
            ref={ref} 
            className="py-20 bg-gray-50 text-center px-6"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={sectionVariants}
        >
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Stay in the Loop</h2>
            <p className="text-lg text-gray-600 mb-8">Join our newsletter for updates & tips.</p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-xl mx-auto">
                <input type="email" placeholder="Enter your email" className="w-full sm:w-auto px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600" />
                <button className="px-8 py-4 bg-purple-600 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300">
                    Subscribe
                </button>
            </div>
        </motion.section>
    );
};

// Footer
const Footer = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px 0px' });
    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    };
    return (
        <motion.footer 
            ref={ref} 
            className="bg-gray-900 text-white py-12 px-6"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={sectionVariants}
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <h3 className="text-2xl font-bold mb-2">MoodEase</h3>
                    <p className="text-gray-400">Your companion for a happier, healthier mind.</p>
                </div>
                <div>
                    <h4 className="text-xl font-semibold mb-3">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">About Us</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Contact</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Community</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-semibold mb-3">Follow Us</h4>
                    <div className="flex justify-center md:justify-start space-x-4 text-gray-400">
                        <a href="#" className="hover:text-white transition-colors duration-200">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors duration-200">Facebook</a>
                        <a href="#" className="hover:text-white transition-colors duration-200">Twitter</a>
                    </div>
                </div>
            </div>
            <div className="text-center mt-12 text-gray-500">
                <p>&copy; 2024 MoodEase. All rights reserved.</p>
            </div>
        </motion.footer>
    );
};

export default App;
