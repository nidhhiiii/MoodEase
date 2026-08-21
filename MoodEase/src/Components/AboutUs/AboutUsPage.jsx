import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Heart,
  Compass,
  Zap,
  Users,
  Shield,
  Lightbulb,
  Smile,
  Frown,
  Box,
  Music,
  Video,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  TrendingUp,
  Star,
  Award,
  BookOpen,
  UserCheck,
  Bot,
  Sun,
} from "lucide-react";
import "./AboutUsPage.css";

// Main Page
const AboutUsPage = () => {
  return (
    <div className="about-wrapper">
      {/* Story Section */}
      <section className="story-section">
        <div className="story-container">
          <h1 style={{color:"#fff"}} className="story-title">
            Our Story: The simple thought that became MoodEase.
          </h1>
          <p className="story-text">
            It started with a simple question: What if no one had to feel alone
            when dealing with stress, anxiety, or burnout? MoodEase was born
            from the idea of making mental wellness accessible, empathetic, and
            AI-powered for everyone.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision-section">
        <div className="mission-vision-container">
          <div className="mission-card">
            <h2 style={{color:"darkred"}}>Our Mission</h2>
            <p>
              To provide emotional support, guidance, and positivity to every
              teen, anytime, anywhere.
            </p>
          </div>
          <div className="vision-card">
            <h2  style={{color:"darkred"}}>Our Vision</h2>
            <p>
              A world where mental health is as prioritized as physical health,
              and no one has to struggle in silence.
            </p>
          </div>
        </div>
      </section>

      <HowMoodEaseWorksSection />
      <UniqueFeaturesSection />
      <ImpactSection />
      <GamifiedJourneySection />
      <GlobalConnectionSection />
      <FutureGoalsSection />
    </div>
  );
};

// How MoodEase Works
const HowMoodEaseWorksSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="how-section">
      <div className="section-header">
        <h2>How It Works</h2>
        <p>It's a simple, four-step journey to a healthier mindset.</p>
      </div>
      <div className="how-container">
        <div className="video-card">
          <video
            className="video"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            ref={videoRef}
            autoPlay
            loop
            playsInline
            muted={isMuted}
          />
          <div className="video-controls">
            <button onClick={togglePlayPause} className="control-btn">
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>
            <button onClick={toggleMute} className="control-btn">
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
          </div>
        </div>
        <div className="steps">
          <Step
            icon={<Smile />}
            title="Track Your Mood"
            desc="A quick emoji log and note about your day is all it takes."
          />
          <Step
            icon={<Bot />}
            title="AI-Powered Insights"
            desc="Our smart AI analyzes your moods and helps you find patterns."
          />
          <Step
            icon={<Sparkles />}
            title="Personalized Tips"
            desc="Get mood-boosting activities, games, or calming music just for you."
          />
          <Step
            icon={<UserCheck />}
            title="Feel Better, Faster"
            desc="Take action and see the positive impact on your emotional well-being."
          />
        </div>
      </div>
    </section>
  );
};

const Step = ({ icon, title, desc }) => (
  <div className="step">
    <div className="step-icon">{icon}</div>
    <div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  </div>
);

// Unique Features
const UniqueFeaturesSection = () => {
  const features = [
    {
      icon: <Bot />,
      title: "AI Mood Tracker",
      description: "Log your feelings and get analysis of your emotional patterns.",
    },
    {
      icon: <Sun />,
      title: "Daily Affirmations",
      description:
        "Receive positive messages and reminders to start your day with confidence.",
    },
    {
      icon: <Music />,
      title: "Relaxation Music",
      description: "Playlists and soundscapes to help you relax or focus.",
    },
    {
      icon: <UserCheck />,
      title: "Chat Support",
      description: "Talk to a trusted virtual companion anytime.",
    },
    {
      icon: <Heart />,
      title: "Guided Meditation",
      description: "Short meditations for stress relief and calmness.",
    },
  ];

  return (
    <section className="features-section">
      <div className="section-header">
        <h2>Our Unique Features</h2>
        <p>
          MoodEase goes beyond a journal with powerful tools designed to help
          you thrive.
        </p>
      </div>
      <div className="features-grid">
        {features.map((feature, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Impact Section
const ImpactSection = () => (
  <section className="impact-section">
    <div className="impact-container">
      <h2 style={{color:"#ffff"}}>We're Making a Difference</h2>
      <div className="impact-content">
        <div className="impact-stat">
          <p className="stat">90%</p>
          <p style={{color:"#ffff"}}>of users reported feeling calmer after 10 days of using MoodEase.</p>
        </div>
        <div className="impact-quote">
          <p style={{color:"#ffff"}}>
            "MoodEase is like having a friend who always understands me. It's
            the first app that actually helps me work through my feelings."
          </p>
          <p style={{color:"#ffff"}} className="quote-author">- Maya, 16</p>
        </div>
      </div>
    </div>
  </section>
);

// Journey Section
const GamifiedJourneySection = () => {
  const journeySteps = [
    {
      title: "From Confusion to Clarity",
      description:
        "Start by logging your feelings, even on cloudy days, to begin your journey.",
      icon: <Frown />,
    },
    {
      title: "Unlock Your Potential",
      description:
        "Discover activities, games, and music suited to your emotional state.",
      icon: <Zap />,
    },
    {
      title: "Become a Positivity Star",
      description:
        "Watch your mood improve and celebrate progress with badges.",
      icon: <Star />,
    },
    {
      title: "Find Your Community",
      description:
        "Connect with others and share your journey in a safe space.",
      icon: <Users />,
    },
  ];

  return (
    <section className="journey-section">
      <div className="section-header">
        <h2>The MoodEase Journey</h2>
        <p>A simple, gamified path to a healthier mindset.</p>
      </div>
      <div className="journey-grid">
        {journeySteps.map((s, i) => (
          <div key={i} className="journey-card">
            <div className="journey-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Global Section
const GlobalConnectionSection = () => (
  <section className="global-section">
    <h2>Building a Global Community</h2>
    <p>
      From students in India to teens in New York, MoodEase is building a
      community where mental health is celebrated, not hidden.
    </p>
    <div className="global-map">[Placeholder: Global Map Graphic]</div>
  </section>
);

// Future Goals
const FutureGoalsSection = () => {
  const goals = [
    "Expand MoodEase to schools and colleges.",
    "Integrate VR relaxation rooms for immersive meditation.",
    "Develop AI-powered therapy recommendations.",
    "Partner with mental health organizations for stronger support.",
  ];
  return (
    <section className="goals-section">
      <div className="section-header">
        <h2>What's Next for MoodEase</h2>
        <p>
          We're always working to improve and expand. Here's a glimpse into the
          future.
        </p>
      </div>
      <ul className="goals-list">
        {goals.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ul>
    </section>
  );
};

export default AboutUsPage;
