import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Mood color map
const moodColors = {
  happy: "bg-yellow-300 text-yellow-800",
  sad: "bg-blue-300 text-blue-800",
  angry: "bg-red-400 text-red-800",
  calm: "bg-green-300 text-green-800",
  stressed: "bg-purple-300 text-purple-800",
};

// Mood emojis map for display
const moodEmojis = {
  happy: "😊",
  sad: "😢",
  angry: "😡",
  calm: "😌",
  stressed: "😩",
};

// Modal for selecting a new mood
const MoodSelectorModal = ({ date, onSelectMood, onClose }) => {
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full relative text-center"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        <motion.button
          className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-200 transition-colors"
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <X />
        </motion.button>
        <h2 className="text-xl font-bold mb-4">How was your day?</h2>
        <div className="flex justify-around gap-2 flex-wrap">
          {Object.keys(moodEmojis).map((mood) => (
            <motion.button
              key={mood}
              className={`p-4 rounded-full text-4xl shadow-md transition-all duration-200 ${moodColors[mood]}`}
              onClick={() => onSelectMood(date, mood, moodEmojis[mood])}
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              {moodEmojis[mood]}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Calendar = ({ month, year, entries, onDayClick, selected }) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.05,
      },
    },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
  };

  const dayVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { opacity: 1, scale: 1 },
  };

  const formatDate = (d) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  return (
    <motion.div
      key={`${month}-${year}`}
      className="grid grid-cols-7 gap-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Empty cells for offset */}
      {Array.from({ length: firstDay }).map((_, i) => (
        <div key={`empty-${i}`} />
      ))}

      {/* Days */}
      {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
        const date = formatDate(day);
        const entry = entries[date];

        return (
          <motion.div
            key={day}
            className={`h-20 flex flex-col items-center justify-center rounded-xl cursor-pointer shadow-md transition-all duration-200 
            ${entry ? moodColors[entry.mood] : "bg-gray-100 text-gray-700"}
            ${selected && selected.date === date ? "ring-2 ring-offset-2 ring-blue-500" : ""}`}
            variants={dayVariants}
            whileHover={{ scale: 1.05, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDayClick({ ...entry, date })}
          >
            <div className="text-sm font-semibold">{day}</div>
            <div className="text-xl mt-1">{entry?.emoji}</div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

const MoodGraph = ({ entries }) => {
    const data = {
        labels: Object.keys(entries).sort(),
        datasets: [
            {
                label: 'Mood Score',
                data: Object.keys(entries).sort().map(date => {
                    const mood = entries[date]?.mood;
                    switch(mood) {
                        case 'happy': return 5;
                        case 'calm': return 4;
                        case 'sad': return 2;
                        case 'angry': return 1;
                        case 'stressed': return 3;
                        default: return 0;
                    }
                }),
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Mood History',
            },
        },
    };

    return <Line data={data} options={options} />;
};

export default function App() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selected, setSelected] = useState(null);
  const [entries, setEntries] = useState({});
  const [showMoodSelector, setShowMoodSelector] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [editingNote, setEditingNote] = useState("");

  // Effect to update editingNote when 'selected' changes
  useEffect(() => {
    if (selected) {
      setEditingNote(selected.note || "");
    }
  }, [selected]);

  const handleDayClick = (entry) => {
      if (entry?.mood) {
          setSelected(entry);
      } else {
          setSelectedDate(entry.date);
          setShowMoodSelector(true);
      }
  };

  // Updated to only use local state
  const handleSelectMood = (date, mood, emoji) => {
      setEntries(prevEntries => ({
        ...prevEntries,
        [date]: { mood, emoji, note: "" }
      }));
      setShowMoodSelector(false);
      setSelectedDate(null);
  };

  // Save the edited note to local state
  const handleSaveNote = () => {
    if (!selected) return;
    const { date } = selected;
    setEntries(prevEntries => ({
      ...prevEntries,
      [date]: { ...prevEntries[date], note: editingNote }
    }));
    setSelected(null); // Close modal on save
  };

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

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

  // Corrected streak calculation logic
  const calculateStreak = () => {
      const sortedDates = Object.keys(entries).sort().reverse();
      if (sortedDates.length === 0) return 0;

      let streak = 0;
      let expectedDate = new Date();
      expectedDate.setHours(0, 0, 0, 0);

      const firstEntryDate = new Date(sortedDates[0]);
      firstEntryDate.setHours(0, 0, 0, 0);

      const dayDiff = (expectedDate.getTime() - firstEntryDate.getTime()) / (1000 * 3600 * 24);

      // If last entry wasn't today or yesterday, current streak is 0
      if (dayDiff > 1) return 0;
    
      // If last entry was yesterday, start counting from yesterday
      if (dayDiff === 1) {
        expectedDate.setDate(expectedDate.getDate() - 1);
      }

      for (const dateStr of sortedDates) {
        const currentDate = new Date(dateStr);
-         currentDate.setHours(0, 0, 0, 0);

        if (currentDate.getTime() === expectedDate.getTime()) {
          streak++;
          expectedDate.setDate(expectedDate.getDate() - 1); // Expect the previous day next
        } else {
          // This handles gaps in dates, e.g., logged today, skipped yesterday, logged day before
          // If we already started a streak (streak > 0), a mismatch breaks it.
          if (streak > 0) {
            break;
          }
        }
      }
      
      return streak;
  };

  const streak = calculateStreak();

  return (
    <div className="p-6 max-w-5xl mx-auto font-sans">
      <div className="flex items-center justify-between mb-6">
        <motion.button
          onClick={handlePrev}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft />
        </motion.button>
        <h2 className="text-2xl font-bold">
          {monthNames[month]} {year}
        </h2>
        <motion.button
          onClick={handleNext}
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight />
        </motion.button>
      </div>

      <div className="grid grid-cols-7 text-center font-semibold mb-2">
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <Calendar month={month} year={year} entries={entries} onDayClick={handleDayClick} selected={selected} />
      </AnimatePresence>

      <div className="mt-6 bg-white shadow-xl rounded-xl p-4 border-2 border-gray-100">
        <h3 className="font-bold text-lg mb-2">Mood Insights</h3>
        <p className="text-gray-600">🔥 Streak: {streak} days</p>
        <p className="text-gray-600">📊 Entries: {Object.keys(entries).length}</p>
  D     <div className="mt-4">
            <MoodGraph entries={entries} />
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full relative"
Two               initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <motion.button
                className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-200 transition-colors"
                onClick={() => setSelected(null)}
                whileHover={{ scale: 1.1, rotate: 90 }}
Example                 whileTap={{ scale: 0.9 }}
              >
                <X />
              </motion.button>
              <h2 className="text-xl font-bold mb-2">
                {selected.emoji} {selected.mood}
  See           </h2>
              <p className="text-gray-600 mb-2">{selected.date}</p>
              <textarea
                className="w-full p-2 border rounded mt-4 bg-gray-50"
D                 rows="3"
                value={editingNote}
                onChange={(e) => setEditingNote(e.target.value)}
Give                 placeholder="Add a journal note..."
              />
              <button
                onClick={handleSaveNote}
                className="mt-4 w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Save Note
              </button>
            </motion.div>
          </motion.div>
        )}
        {showMoodSelector && (
            <MoodSelectorModal 
                date={selectedDate} 
Do                 onSelectMood={handleSelectMood} 
                onClose={() => setShowMoodSelector(false)} 
            />
        )}
      </AnimatePresence>
    </div>
  );
}

