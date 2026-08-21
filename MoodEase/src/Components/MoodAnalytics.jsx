import React, { useState } from 'react';
import { 
  Frown, Annoyed, Meh, Smile, Laugh, 
  Save, BarChart3, Trophy, ChevronRight, 
  ArrowLeft, Star, Zap, Coffee 
} from 'lucide-react';

// --- Mood Analytics Component ---
// This component renders the analytics page content.
const MoodAnalytics = ({ setView }) => {
  // Mock data for the chart
  const moodData = [
    { day: 'Mon', mood: 'Good', height: 'h-32', color: 'bg-green-500' },
    { day: 'Tue', mood: 'Neutral', height: 'h-24', color: 'bg-yellow-500' },
    { day: 'Wed', mood: 'Bad', height: 'h-16', color: 'bg-orange-500' },
    { day: 'Thu', mood: 'Good', height: 'h-32', color: 'bg-green-500' },
    { day: 'Fri', mood: 'Great', height: 'h-40', color: 'bg-blue-500' },
    { day: 'Sat', mood: 'Neutral', height: 'h-24', color: 'bg-yellow-500' },
    { day: 'Sun', mood: 'Good', height: 'h-32', color: 'bg-green-500' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fadeIn">
      <button
        onClick={() => setView('journal')}
        className="inline-flex items-center gap-2 text-yellow-600 hover:text-yellow-700 transition-all mb-4"
      >
        <ArrowLeft size={18} />
        Back to Journal
      </button>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
          Your Mood Analytics
        </h2>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center">
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-sm font-medium text-gray-500 uppercase">Most Common Mood</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">Good</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-sm font-medium text-gray-500 uppercase">Journal Entries</h3>
            <p className="text-2xl font-bold mt-2">14</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="text-sm font-medium text-gray-500 uppercase">Current Streak</h3>
            <p className="text-2xl font-bold mt-2">4 Days</p>
          </div>
        </div>

        {/* Mock Bar Chart */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-center">Mood Over Time (Last 7 Days)</h3>
          <div className="flex justify-around items-end bg-gray-50 p-6 rounded-lg h-64 border border-gray-200">
            {moodData.map((data) => (
              <div key={data.day} className="flex flex-col items-center group">
                <div 
                  className={`w-10 md:w-12 ${data.height} ${data.color} rounded-t-lg transition-all duration-300 hover:opacity-80`}
                  title={`${data.day}: ${data.mood}`}
                >
                </div>
                <span className="text-xs font-medium text-gray-500 mt-2">{data.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Streaks & Rewards Component ---
// This component renders the rewards page content.
const StreaksAndRewards = ({ setView }) => {
  const rewards = [
    { icon: Star, name: 'First Entry', description: 'You started your journey!', achieved: true },
    { icon: Zap, name: '3-Day Streak', description: 'Keep the momentum going.', achieved: true },
    { icon: Coffee, name: 'Morning Reflect', description: 'Journaled 3 mornings in a row.', achieved: false },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-fadeIn">
      <button
        onClick={() => setView('journal')}
        className="inline-flex items-center gap-2 text-yellow-600 hover:text-yellow-700 transition-all mb-4"
      >
        <ArrowLeft size={18} />
        Back to Journal
      </button>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
          Streaks & Rewards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <div 
              key={reward.name}
              className={`p-6 rounded-lg border-2 ${reward.achieved ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 bg-white'}`}
            >
              <reward.icon size={40} className={`mb-4 ${reward.achieved ? 'text-yellow-500' : 'text-gray-500'}`} />
              <h3 className={`text-xl font-semibold ${reward.achieved ? 'text-gray-900' : 'text-gray-500'}`}>{reward.name}</h3>
              <p className="text-gray-500 mt-1">{reward.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// --- Journal Component ---
// This component renders the main journal entry page.
const Journal = ({ setView }) => {
  const [selectedMood, setSelectedMood] = useState('Neutral');
  const [journalEntry, setJournalEntry] = useState('');
  const [moodTags, setMoodTags] = useState('');
  const [energyLevel, setEnergyLevel] = useState('');
  const [emotions, setEmotions] = useState('');
  const [saveState, setSaveState] = useState('idle'); // 'idle', 'saving', 'saved'

  const moods = [
    { name: 'Terrible', icon: Frown, color: 'text-red-500' },
    { name: 'Bad', icon: Annoyed, color: 'text-orange-500' },
    { name: 'Neutral', icon: Meh, color: 'text-yellow-500' },
    { name: 'Good', icon: Smile, color: 'text-green-500' },
    { name: 'Great', icon: Laugh, color: 'text-blue-500' },
  ];

  const reflectionPrompts = [
    "What was one thing that brought you joy today?",
    "What challenge did you face, and how did you handle it?",
    "What are you grateful for right now?",
  ];

  const handleSave = () => {
    setSaveState('saving');
    // In a real app, you'd save this data to a backend
    console.log({
      mood: selectedMood,
      entry: journalEntry,
      tags: moodTags,
      energy: energyLevel,
      emotions: emotions,
    });
    
    // Simulate a save operation
    setTimeout(() => {
      setSaveState('saved');
      // Reset button after a short delay
      setTimeout(() => setSaveState('idle'), 2000);
    }, 1000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-white to-gray-50 py-20 text-center animate-fadeIn">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4">
          Reflect. Release. Reset.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Take a moment to check in with yourself. Your feelings matter, and tracking them can bring clarity and peace.
        </p>
      </section>

      {/* Main Journaling Area */}
      <main className="max-w-4xl mx-auto p-6 space-y-8 animate-fadeIn">
        {/* Journal Card */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="p-8 space-y-6">
            
            {/* Mood Selector */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-center">How are you feeling today?</h2>
              <div className="flex justify-around items-center flex-wrap gap-4">
                {moods.map((mood) => (
                  <button
                    key={mood.name}
                    onClick={() => setSelectedMood(mood.name)}
                    className={`flex flex-col items-center p-4 rounded-lg border-2 w-24 h-24 justify-center transition-all duration-200
                      ${selectedMood === mood.name
                        ? 'bg-yellow-50 border-yellow-500 shadow-lg scale-105'
                        : 'bg-white border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                      }`}
                  >
                    <mood.icon size={32} className={`${selectedMood === mood.name ? mood.color : 'text-gray-500'}`} />
                    <span className="mt-2 text-sm font-medium">{mood.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Journal Entry Textbox */}
            <div className="border-t border-gray-200 pt-6">
              <label htmlFor="journal-entry" className="text-lg font-semibold mb-2 block">
                Your Journal Entry
              </label>
              <textarea
                id="journal-entry"
                rows="6"
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="Describe what’s on your mind today..."
                className="w-full p-4 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-gray-400 focus:bg-white"
              ></textarea>
            </div>

            {/* Optional Fields */}
            <div className="border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="mood-tags" className="text-sm font-medium mb-1 block text-gray-500">Mood Tags</label>
                <input
                  type="text"
                  id="mood-tags"
                  value={moodTags}
                  onChange={(e) => setMoodTags(e.target.value)}
                  placeholder="e.g., grateful, stressed"
                  className="w-full p-3 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="energy-level" className="text-sm font-medium mb-1 block text-gray-500">Energy Level</label>
                <select
                  id="energy-level"
                  value={energyLevel}
                  onChange={(e) => setEnergyLevel(e.target.value)}
                  className="w-full p-3 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white"
                >
                  <option value="">Select...</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label htmlFor="emotions" className="text-sm font-medium mb-1 block text-gray-500">Emotions</label>
                <input
                  type="text"
                  id="emotions"
                  value={emotions}
                  onChange={(e) => setEmotions(e.target.value)}
                  placeholder="e.g., calm, anxious"
                  className="w-full p-3 bg-gray-100 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Reflection Prompts */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold mb-3">Reflection Prompts</h3>
              <ul className="space-y-3">
                {reflectionPrompts.map((prompt, index) => (
                  <li key={index} className="border-l-4 border-yellow-500 pl-4">
                    <p className="italic text-gray-600">{prompt}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Save Button */}
          <div className="bg-gray-50 p-6 text-right">
            <button
              onClick={handleSave}
              disabled={saveState !== 'idle'}
              className={`inline-flex items-center justify-center gap-2 px-8 py-3 font-bold rounded-lg shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-50
                ${saveState === 'idle' ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-600' : ''}
                ${saveState === 'saving' ? 'bg-yellow-600 text-white cursor-not-allowed' : ''}
                ${saveState === 'saved' ? 'bg-green-600 text-white' : ''}
              `}
            >
              <Save size={18} />
              {saveState === 'idle' ? 'Save Entry' : saveState === 'saving' ? 'Saving...' : 'Saved!'}
            </button>
          </div>
        </div>

          {/* Analytics Links */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setView('analytics')}
            className="flex items-center justify-between p-6 bg-white shadow-sm rounded-lg border-2 border-transparent hover:border-yellow-500 hover:bg-gray-50 transition-all duration-200 group text-left"
          >
            <div className="flex items-center gap-4">
              <BarChart3 size={24} className="text-yellow-500" />
              <span className="text-lg font-semibold">View Mood Analytics</span>
            </div>
            <ChevronRight size={20} className="text-gray-500 group-hover:text-yellow-500" />
          </button>
          <button
            onClick={() => setView('rewards')}
            className="flex items-center justify-between p-6 bg-white shadow-sm rounded-lg border-2 border-transparent hover:border-yellow-500 hover:bg-gray-50 transition-all duration-200 group text-left"
          >
            <div className="flex items-center gap-4">
              <Trophy size={24} className="text-yellow-500" />
              <span className="text-lg font-semibold">Streaks & Rewards</span>
            </div>
            <ChevronRight size={20} className="text-gray-500 group-hover:text-yellow-500" />
          </button>
        </section>
      </main>
    </>
  );
};

// Main App Component
export default function App() {
  const [view, setView] = useState('journal'); // 'journal', 'analytics', 'rewards'

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
      {/* We add a simple animation keyframe for fading in new views */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
      
      {view === 'journal' && <Journal setView={setView} />}
      {view === 'analytics' && <MoodAnalytics setView={setView} />}
      {view === 'rewards' && <StreaksAndRewards setView={setView} />}
    </div>
  );
}


