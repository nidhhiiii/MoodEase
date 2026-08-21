import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";  // For the new X logo

import './TeenStoriesPage.css';

function TeenStoriesPage() {
    const stories = [
        {
            title: "Finding My Calm",
            author: "Liam, 17",
            videoUrl: "https://www.pexels.com/download/video/6617463/",
            text: "I used to feel so overwhelmed. MoodEase helped me find simple ways to just breathe and reset. It’s a game-changer.",
            platform: "Instagram",
        },
        {
            title: "Embracing My Joy",
            author: "Chloe, 16",
            videoUrl: "https://www.pexels.com/download/video/4962731/",
            text: "My mood felt like a rollercoaster, but now I have a way to track it and celebrate the small wins. I'm starting to feel like myself again.",
            platform: "Instagram",
        },
        {
            title: "Finding My People",
            author: "Sam, 18",
            videoUrl: "https://www.pexels.com/download/video/4994033/",
            text: "I didn’t realize how many other people felt the same way I did. The community section made me feel so much less alone.",
            platform: "Instagram",
        },
        {
            title: "Dancing Again",
            author: "Kran, 18",
            videoUrl: "https://www.pexels.com/download/video/8135338/",
            text: "I finally started sharing fun moments again. It feels good to be myself.",
            platform: "TikTok",
        },
        {
            title: "Brighter Days",
            author: "Lisa, 18",
            videoUrl: "https://www.pexels.com/download/video/4101311/",
            text: "MoodEase helped me find routines that brighten my day.",
            platform: "Twitter",
        },
        {
            title: "Finding My Balance",
            author: "Anita, 18",
            videoUrl: "https://www.pexels.com/download/video/8489200/",
            text: "The journey isn’t easy, but now I feel like I’m not walking it alone.",
            platform: "TikTok",
        },
    ];

    const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStoryIndex((prevIndex) => (prevIndex + 1) % stories.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [stories.length]);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load();
        }
    }, [currentStoryIndex]);

    const handleNextStory = () => {
        setCurrentStoryIndex((prevIndex) => (prevIndex + 1) % stories.length);
        setIsPlaying(true);
    };

    const handlePrevStory = () => {
        setCurrentStoryIndex((prevIndex) => (prevIndex - 1 + stories.length) % stories.length);
        setIsPlaying(true);
    };

    const handlePlayPause = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleMuteUnmute = () => {
        if (videoRef.current.muted) {
            videoRef.current.muted = false;
            setIsMuted(false);
        } else {
            videoRef.current.muted = true;
            setIsMuted(true);
        }
    };

    // ✅ Fixed getPlatformIcon to return correct component
    const getPlatformIcon = (platform) => {
        switch (platform) {
            case 'TikTok':
                return <FaTiktok className="icon" />;
            case 'Instagram':
                return <FaInstagram className="icon" />;
            case 'Twitter':
                return <FaXTwitter className="icon" />;
            default:
                return null;
        }
    };

    return (
        <div className="teen-stories">
            {/* Hero Section */}
            <div className="hero">
                <video
                    src="https://www.pexels.com/download/video/9902440/"
                    autoPlay
                    loop
                    muted
                ></video>
                <div className="hero-text">
                    <h1>You Are Not Alone.</h1>
                    <p>
                        Hear from other teens who have found their way to a healthier mindset with MoodEase.
                    </p>
                </div>
            </div>

            {/* Stories Section */}
            <section className="stories-section">
                <h2>Real Stories, Real Journeys</h2>
                <div className="story-card">
                    <video
                        ref={videoRef}
                        key={stories[currentStoryIndex].videoUrl}
                        src={stories[currentStoryIndex].videoUrl}
                        autoPlay
                        loop
                        muted={isMuted}
                    ></video>

                    <div className="controls">
                        <button onClick={handlePlayPause}>
                            {isPlaying ? <Pause /> : <Play />}
                        </button>
                        <button onClick={handleMuteUnmute}>
                            {isMuted ? <VolumeX /> : <Volume2 />}
                        </button>
                    </div>
                </div>

                <div className="navigation">
                    <button onClick={handlePrevStory}>Prev</button>
                    <button onClick={handleNextStory}>Next</button>
                </div>

                <div className="story-details">
                    <p className="story-text">"{stories[currentStoryIndex].text}"</p>
                    <p className="story-author">{stories[currentStoryIndex].author}</p>
                    <div className="platform">
                        {getPlatformIcon(stories[currentStoryIndex].platform)}
                        <span>{stories[currentStoryIndex].platform}</span>
                    </div>
                </div>
            </section>

            {/* Social Media Grid */}
            <section className="stories-grid">
                <h2>More Stories from the Community</h2>
                <p>Short, impactful moments shared by teens like you.</p>
                <div className="grid">
                    {stories.map((story, index) => (
                        <div key={index} className="grid-item">
                            <video src={story.videoUrl} autoPlay loop muted></video>
                            <div className="grid-overlay">
                                <p >
                                    {getPlatformIcon(story.platform)} {story.platform}
                                </p>
                                <p>{story.text}</p>
                                <p>- {story.author}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default TeenStoriesPage;
