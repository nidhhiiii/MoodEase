import React, { useState, useRef } from "react";
import {
  Smile,
  Frown,
  Meh,
  Zap,
  Leaf,
  Music,
  Video,
  MessageCircle,
  Star,
  Sun,
  Play,
  Pause,
  TrendingUp,
  Calendar,
  Wand2,
  Quote,
} from "lucide-react";
import "./WellnessHubPage.css"; // CSS file for styles

function WellnessHubPage() {
  return (
    <div className="wellness-page">
      <HeaderSection />
      <AffirmationsSection />
      <MoodTrackerSection />
      <RelaxationToolsSection />
      <ChallengesSection />
      <CommunitySection />
      <CreativeWidgetsSection />
    </div>
  );
}

// Header
const HeaderSection = () => (
  <section className="header-section">
    <h1>Your Personal Wellness Hub</h1>
    <p>
      A toolkit for your mind. Track your moods, find your balance, and feel
      good.
    </p>
  </section>
);

// Affirmations
const AffirmationsSection = () => {
  const affirmations = [
    "Believe in yourself a little more.",
    "You are worthy of great things.",
    "Today is a new opportunity to grow.",
    "Your feelings are valid.",
    "Small steps in the right direction can be the biggest steps of your life.",
  ];
  const [currentAffirmation, setCurrentAffirmation] = useState(affirmations[0]);

  const getNewAffirmation = () => {
    const newIndex = Math.floor(Math.random() * affirmations.length);
    setCurrentAffirmation(affirmations[newIndex]);
  };

  return (
    <section className="affirmations-section">
      <h2>
        <Quote size={24} /> Daily Affirmation
      </h2>
      <p className="affirmation">"{currentAffirmation}"</p>
      <button onClick={getNewAffirmation} className="btn">
        New Affirmation
      </button>
    </section>
  );
};

// Mood Tracker
const MoodTrackerSection = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Calm", emoji: "😌" },
    { name: "Neutral", emoji: "😐" },
    { name: "Anxious", emoji: "😟" },
    { name: "Sad", emoji: "😔" },
  ];

  return (
    <section className="mood-section">
      <h2>How are you feeling today?</h2>
      <div className="mood-options">
        {moods.map((mood) => (
          <button
            key={mood.name}
            onClick={() => setSelectedMood(mood)}
            className={`mood-btn ${
              selectedMood?.name === mood.name ? "active" : ""
            }`}
          >
            <span>{mood.emoji}</span>
            <p>{mood.name}</p>
          </button>
        ))}
      </div>
      {selectedMood && (
        <div className="mood-result">
          <p>Based on your mood, let's explore your journey.</p>
          <p>
            <Calendar size={18} /> Mood Calendar:{" "}
            <strong>View trends over time</strong>
          </p>
          <p>
            <TrendingUp size={18} /> Insight:{" "}
            <strong>"You've been most calm on weekends."</strong>
          </p>
        </div>
      )}
    </section>
  );
};

// Relaxation Tools
const RelaxationToolsSection = () => {
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleAudio = () => {
    if (isSoundPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsSoundPlaying(!isSoundPlaying);
  };

  return (
    <section className="relax-section">
      <h2>Relax & Recharge</h2>
      <div className="relax-grid">
        <div className="relax-card">
          <Video size={36} />
          <h3>Breathing Exercises</h3>
          <p>Follow a guided animation to calm your mind and body.</p>
          <button className="btn">Start Now</button>
        </div>
        <div className="relax-card">
          <Music size={36} />
          <h3>Nature Sounds</h3>
          <p>Listen to the soothing sounds of rain or ocean waves.</p>
          <audio
            ref={audioRef}
            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            loop
          />
          <button className="btn" onClick={toggleAudio}>
            {isSoundPlaying ? <Pause /> : <Play />}
          </button>
        </div>
        <div className="relax-card">
          <Video size={36} />
          <h3>Guided Meditation</h3>
          <p>Follow along with a calming voice to find peace.</p>
          <button className="btn">Start</button>
        </div>
      </div>
    </section>
  );
};

// Challenges
const ChallengesSection = () => {
  const challenges = [
    { name: "Gratitude Journal", duration: "7-Day", icon: <Star /> },
    { name: "Mindful Mornings", duration: "7-Day", icon: <Sun /> },
    { name: "No Social Media", duration: "7-Day", icon: <MessageCircle /> },
  ];
  return (
    <section className="challenges-section">
      <h2>Personal Growth Challenges</h2>
      <div className="challenge-grid">
        {challenges.map((c, i) => (
          <div key={i} className="challenge-card">
            {c.icon}
            <h3>{c.name}</h3>
            <p>{c.duration}</p>
            <button className="btn">Join Challenge</button>
          </div>
        ))}
      </div>
    </section>
  );
};

// Community
const CommunitySection = () => (
  <section className="community-section">
    <h2>Connect with Your Community</h2>
    <p>
      Share your story, find encouragement, and grow with others on the same
      journey.
    </p>
    <a href="#" className="btn yellow">
      Join the Community
    </a>
  </section>
);

// Creative Widgets
const CreativeWidgetsSection = () => {
  const [surprise, setSurprise] = useState({
    type: "quote",
    content: "Be kind to yourself today.",
  });

  const getSurprise = () => {
    const surprises = [
      { type: "quote", content: "Believe in yourself a little more." },
      { type: "quote", content: "Small steps can lead to big changes." },
      { type: "gif", content: "https://media.giphy.com/media/l4hL25Y7wF9v9uDkI/giphy.gif" },
      { type: "gif", content: "https://media.giphy.com/media/3o7TKr6o1o1eO8t5cQ/giphy.gif" },
    ];
    setSurprise(surprises[Math.floor(Math.random() * surprises.length)]);
  };

  return (
    <section className="widgets-section">
      <div className="widget-card">
        <h3>Surprise Me!</h3>
        <button onClick={getSurprise} className="btn">
          <Wand2 /> Give me a surprise
        </button>
        <div className="surprise-box">
          {surprise.type === "quote" ? (
            <p>"{surprise.content}"</p>
          ) : (
            <img src={surprise.content} alt="Surprise GIF" />
          )}
        </div>
      </div>
      <div className="widget-card">
        <h3>Gratitude Wall</h3>
        <p>What are you thankful for today?</p>
        <textarea placeholder="I’m grateful for..."></textarea>
        <button className="btn green">Add to Wall</button>
      </div>
    </section>
  );
};

export default WellnessHubPage;
