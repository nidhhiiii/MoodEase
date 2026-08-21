import React, { useState, useRef, useEffect } from 'react';
import { Timer, Zap, BookOpen, Clock, Lightbulb, CheckCircle, ChevronDown, ChevronRight, Play, Pause, Trash, Download, Music } from 'lucide-react';

const studyTips = [
    {
        icon: <Clock className="icon orange" />,
        title: "Pomodoro Timer",
        text: "Break your study time into focused 25-minute intervals, with short breaks in between. It boosts focus and prevents burnout.",
        category: "Time Management"
    },
    {
        icon: <Lightbulb className="icon yellow" />,
        title: "Active Recall",
        text: "Instead of passively re-reading, actively test yourself on what you've learned. It strengthens memory and helps you learn faster.",
        category: "Memory Hacks"
    },
    {
        icon: <BookOpen className="icon indigo" />,
        title: "Mind Mapping",
        text: "Visually organize your notes and ideas. It helps you see connections between concepts and makes complex topics easier to understand.",
        category: "Note-taking"
    },
    {
        icon: <Zap className="icon purple" />,
        title: "Spaced Repetition",
        text: "Review information at increasing intervals over time. This smart technique ensures you never forget key facts.",
        category: "Memory Hacks"
    },
];

const categories = [
    {
        name: "Time Management ⏳",
        tips: [
            {
                title: "The Eisenhower Matrix",
                text: "Sort your tasks into four quadrants: Urgent/Important, Important/Not Urgent, Urgent/Not Important, and Not Urgent/Not Important. Focus on the most important tasks first.",
            },
            {
                title: "Time Blocking",
                text: "Schedule every minute of your study session. This makes your time feel more intentional and helps you avoid getting distracted."
            }
        ]
    },
    {
        name: "Note-taking 📝",
        tips: [
            {
                title: "The Cornell Method",
                text: "Divide your page into three sections: notes, cues, and a summary. This helps you organize information and review it efficiently."
            },
            {
                title: "Digital Notes",
                text: "Use apps like Notion or Evernote to keep all your notes organized, searchable, and accessible across all your devices."
            }
        ]
    },
    {
        name: "Exam Preparation 🎯",
        tips: [
            {
                title: "Practice with Past Papers",
                text: "The best way to prepare for an exam is to simulate the real thing. Use past papers to get a feel for the format and question types."
            },
            {
                title: "Mock Tests",
                text: "Take a full mock test under timed conditions to identify your weak spots and get a feel for pacing yourself on the day of the exam."
            }
        ]
    }
];

function StudyHacksPage() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [openCategory, setOpenCategory] = useState(null);
    const headerRef = useRef(null);
    const [offset, setOffset] = useState(0);

    // Parallax effect
    useEffect(() => {
        const handleScroll = () => {
            if (headerRef.current) {
                setOffset(window.scrollY * 0.5);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTask.trim() === '') return;
        setTasks([...tasks, { text: newTask, completed: false }]);
        setNewTask('');
    };

    const handleToggleTask = (index) => {
        const newTasks = [...tasks];
        newTasks[index].completed = !newTasks[index].completed;
        setTasks(newTasks);
    };

    const handleDeleteTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    const handleCategoryToggle = (index) => {
        setOpenCategory(openCategory === index ? null : index);
    };

    return (
        <div className={`study-page ${isDarkMode ? 'dark-mode' : ''}`}>
            {/* Dark/Light Mode Toggle */}
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="dark-toggle">
                {isDarkMode ? "☀️" : "🌙"}
            </button>

            {/* Hero Section */}
            <header ref={headerRef} className="hero-section" style={{ transform: `translateY(${offset}px)` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Smart Study Hacks for Students 📚⚡</h1>
                    <p>Boost your focus, learn faster, and balance studies with life.</p>
                    <button className="cta-btn">Start Your Journey</button>
                </div>
            </header>

            <main className="main-content">
                {/* Tools Section */}
                <section className="tools-section">
                    <h2>Your Personal Study Tools</h2>
                    <div className="tools-grid">
                        <PomodoroTimer isDarkMode={isDarkMode} />

                        {/* To-Do List */}
                        <div className="todo-list">
                            <h3><CheckCircle /> Your Study To-Do List</h3>
                            <form onSubmit={handleAddTask} className="todo-form">
                                <input
                                    type="text"
                                    value={newTask}
                                    onChange={(e) => setNewTask(e.target.value)}
                                    placeholder="Add a new task..."
                                />
                                <button type="submit">Add</button>
                            </form>
                            <ul>
                                {tasks.map((task, index) => (
                                    <li key={index} className={task.completed ? 'completed' : ''}>
                                        <label>
                                            <input type="checkbox" checked={task.completed} onChange={() => handleToggleTask(index)} />
                                            {task.text}
                                        </label>
                                        <button onClick={() => handleDeleteTask(index)}>
                                            <Trash />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Quick Tips */}
                <section className="quick-tips">
                    <h2>Quick Tips & Tricks</h2>
                    <div className="tips-grid">
                        {studyTips.map((tip, index) => (
                            <div key={index} className="tip-card">
                                {tip.icon}
                                <h3>{tip.title}</h3>
                                <p>{tip.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Resources */}
                <section className="resources">
                    <h2>Essential Study Resources</h2>
                    <div className="resources-grid">
                        <a href="#" className="resource-card">
                            <Download />
                            <h3>Study Planners</h3>
                            <p>Free PDF templates to organize your week.</p>
                        </a>
                        <a href="https://open.spotify.com/playlist/37i9dQZF1DXaUDX0v3oHlU" target="_blank" rel="noreferrer" className="resource-card">
                            <Music />
                            <h3>Focus Music</h3>
                            <p>Curated lo-fi and classical playlists.</p>
                        </a>
                        <a href="#" className="resource-card">
                            <BookOpen />
                            <h3>Exam Guides</h3>
                            <p>E-books and guides for acing your tests.</p>
                        </a>
                    </div>
                </section>

                {/* Categories Accordion */}
                <section className="categories">
                    <h2>Hacks by Category</h2>
                    {categories.map((category, index) => (
                        <div key={index} className="category">
                            <button onClick={() => handleCategoryToggle(index)} className="category-header">
                                {category.name} {openCategory === index ? <ChevronDown /> : <ChevronRight />}
                            </button>
                            {openCategory === index && (
                                <ul className="category-content">
                                    {category.tips.map((tip, i) => (
                                        <li key={i}>
                                            <h4>{tip.title}</h4>
                                            <p>{tip.text}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </section>

                {/* Motivation */}
                <section className="motivation">
                    <h2>You've Got This!</h2>
                    <blockquote>"Success is the sum of small efforts, repeated day in and day out."</blockquote>
                    <cite>― Robert Collier</cite>
                </section>

                {/* Videos */}
                <section className="videos">
                    <h2>Watch & Learn</h2>
                    <div className="video-grid">
                        <iframe 
                            src="https://www.youtube.com/embed/j_h30d1tJz8"
                            title="Study Hacks"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                        <div className="infographic">
                            <h3>Top 5 Study Hacks</h3>
                            <p>Infographic Coming Soon!</p>
                            <img src="https://placehold.co/400x250/E2E8F0/A0AEC0?text=Infographic+Placeholder" alt="Infographic Placeholder" />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

// Pomodoro Timer Component
const PomodoroTimer = ({ isDarkMode }) => {
    const [time, setTime] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [isResting, setIsResting] = useState(false);
    const [focusMinutes, setFocusMinutes] = useState(25);
    const [breakMinutes, setBreakMinutes] = useState(5);
    const timerRef = useRef(null);

    useEffect(() => {
        if (isActive && time > 0) {
            timerRef.current = setInterval(() => {
                setTime((prev) => prev - 1);
            }, 1000);
        } else if (time === 0) {
            clearInterval(timerRef.current);
            setIsResting(!isResting);
            setTime(isResting ? focusMinutes * 60 : breakMinutes * 60);
        }
        return () => clearInterval(timerRef.current);
    }, [isActive, time, isResting, focusMinutes, breakMinutes]);

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="pomodoro">
            <h3><Timer /> Pomodoro Timer</h3>
            <p>{isResting ? "Break Time!" : "Focus Time"}</p>
            <h2>{formatTime(time)}</h2>
            <div className="pomodoro-controls">
                <button onClick={() => setIsActive(!isActive)}>
                    {isActive ? <Pause /> : <Play />}
                </button>
                <button onClick={() => {
                    setIsActive(false);
                    setIsResting(false);
                    setTime(focusMinutes * 60);
                }}>
                    Reset
                </button>
            </div>
            <div className="pomodoro-inputs">
                <label>
                    Focus (min)
                    <input type="number" value={focusMinutes} onChange={(e) => setFocusMinutes(+e.target.value)} disabled={isActive}/>
                </label>
                <label>
                    Break (min)
                    <input type="number" value={breakMinutes} onChange={(e) => setBreakMinutes(+e.target.value)} disabled={isActive}/>
                </label>
            </div>
        </div>
    );
};

export default StudyHacksPage;
