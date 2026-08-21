import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

// Game Components
const TicTacToe = () => {
    const initialBoard = Array(9).fill(null);
    const [board, setBoard] = useState(initialBoard);
    const [isXNext, setIsXNext] = useState(true);
    const [status, setStatus] = useState('Next player: X');

    useEffect(() => {
        const winner = calculateWinner(board);
        if (winner) {
            setStatus(`Winner: ${winner}`);
        } else if (board.every(Boolean)) {
            setStatus("It's a draw!");
        } else {
            setStatus(`Next player: ${isXNext ? 'X' : 'O'}`);
        }
    }, [board, isXNext]);

    const calculateWinner = (squares) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6],
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return null;
    };

    const handleClick = (i) => {
        if (calculateWinner(board) || board[i]) {
            return;
        }
        const newBoard = [...board];
        newBoard[i] = isXNext ? 'X' : 'O';
        setBoard(newBoard);
        setIsXNext(!isXNext);
    };

    const renderSquare = (i) => (
        <button
            key={i}
            className="w-20 h-20 text-4xl font-bold bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200 shadow-md"
            onClick={() => handleClick(i)}
        >
            {board[i]}
        </button>
    );

    const resetGame = () => {
        setBoard(initialBoard);
        setIsXNext(true);
    };

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-4">Tic-Tac-Toe</h3>
            <p className="text-lg mb-4">{status}</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
                {Array.from({ length: 9 }).map((_, i) => renderSquare(i))}
            </div>
            <button onClick={resetGame} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-red-500 hover:bg-red-600 text-white">
                Reset
            </button>
        </div>
    );
};

const WordScramble = () => {
    const words = ["mood", "calm", "happy", "peace", "joy"];
    const [word, setWord] = useState("");
    const [scrambledWord, setScrambledWord] = useState("");
    const [guess, setGuess] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        getNewWord();
    }, []);

    const getNewWord = () => {
        const newWord = words[Math.floor(Math.random() * words.length)];
        setWord(newWord);
        setScrambledWord(newWord.split('').sort(() => 0.5 - Math.random()).join(''));
        setGuess("");
        setMessage("");
    };

    const checkGuess = () => {
        if (guess.toLowerCase() === word) {
            setMessage("Correct! Great job!");
        } else {
            setMessage("Not quite. Try again!");
        }
    };

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-4">Word Scramble</h3>
            <p className="text-xl font-bold tracking-widest mb-4">{scrambledWord}</p>
            <input
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Unscramble the word..."
                className="px-4 py-2 rounded-xl bg-gray-200 text-gray-900 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 mb-4"
            />
            <div className="flex gap-4">
                <button onClick={checkGuess} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-green-500 hover:bg-green-600 text-white">
                    Submit
                </button>
                <button onClick={getNewWord} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-gray-300 hover:bg-gray-400 text-gray-800">
                    Next Word
                </button>
            </div>
            <p className="mt-4 text-lg">{message}</p>
        </div>
    );
};

const QuickGames = () => {
    // Mock user data for leaderboard
    const mockLeaderboard = [
        { id: "user1", name: "StarGazer", score: 980, country: "USA", flag: "🇺🇸" },
        { id: "user2", name: "MysticMage", score: 950, country: "UK", flag: "🇬🇧" },
        { id: "user3", name: "ShadowStrider", score: 920, country: "India", flag: "🇮🇳" },
        { id: "user4", name: "PixelPioneer", score: 890, country: "Canada", flag: "🇨🇦" },
        { id: "user5", name: "LunarLynx", score: 850, country: "Australia", flag: "🇦🇺" },
        { id: "user6", name: "CosmicCrusader", score: 820, country: "Germany", flag: "🇩🇪" },
        { id: "user7", name: "GalacticNomad", score: 780, country: "France", flag: "🇫🇷" },
        { id: "user8", name: "QuantumQuest", score: 750, country: "Brazil", flag: "🇧🇷" },
        { id: "user9", name: "EchoKnight", score: 710, country: "Japan", flag: "🇯🇵" },
        { id: "user10", name: "BlazeRider", score: 680, country: "Mexico", flag: "🇲🇽" },
        { id: "user11", name: "ZenithWanderer", score: 650, country: "China", flag: "🇨🇳" },
        { id: "user12", name: "AetherAura", score: 610, country: "Spain", flag: "🇪🇸" },
        { id: "user13", name: "VortexVoyager", score: 580, country: "South Africa", flag: "🇿🇦" },
        { id: "user14", name: "NovaKnight", score: 540, country: "Russia", flag: "🇷🇺" },
        { id: "user15", name: "DreamCaster", score: 510, country: "Italy", flag: "🇮🇹" },
    ];

    const [myScore, setMyScore] = useState(0);
    const [myRank, setMyRank] = useState(null);

    // Initial score setup and rank
    useEffect(() => {
        const savedScore = localStorage.getItem('myScore') || 0;
        setMyScore(Number(savedScore));
        const newRank = Math.floor(Math.random() * (mockLeaderboard.length)) + 1;
        setMyRank(newRank);
    }, []);

    // Function to add a mock score
    const addMockScore = () => {
        const newScore = myScore + 10;
        setMyScore(newScore);
        localStorage.setItem('myScore', newScore);
        const newRank = Math.floor(Math.random() * (mockLeaderboard.length)) + 1;
        setMyRank(newRank);
    };

    // --- State for Number Guessing Game ---
    const [randomNumber, setRandomNumber] = useState(null);
    const [guessCount, setGuessCount] = useState(0);
    const [guessInput, setGuessInput] = useState('');
    const [guessingMessage, setGuessingMessage] = useState('');
    const [isGuessingGameActive, setIsGuessingGameActive] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        initializeGuessingGame();
    }, []);

    const initializeGuessingGame = () => {
        setRandomNumber(Math.floor(Math.random() * 100) + 1);
        setGuessCount(0);
        setGuessingMessage('');
        setGuessInput('');
        setIsGuessingGameActive(true);
    };

    const checkGuess = () => {
        const userGuess = Number(guessInput);
        if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            setGuessingMessage('Please enter a valid number between 1 and 100.');
            return;
        }

        const newGuessCount = guessCount + 1;
        setGuessCount(newGuessCount);

        if (userGuess === randomNumber) {
            setGuessingMessage(`Congratulations! You guessed the number in ${newGuessCount} tries.`);
            setIsGuessingGameActive(false);
        } else if (newGuessCount >= 10) {
            setGuessingMessage(`Game Over. The number was ${randomNumber}.`);
            setIsGuessingGameActive(false);
        } else if (userGuess < randomNumber) {
            setGuessingMessage('Too low! Try again.');
        } else {
            setGuessingMessage('Too high! Try again.');
        }
    };

    // --- State for Rock, Paper, Scissors ---
    const [userScore, setUserScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);
    const [rpsResults, setRpsResults] = useState('');
    const choices = ['rock', 'paper', 'scissors'];

    const playGame = (userChoice) => {
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        let resultMessage = `You chose ${userChoice}. The computer chose ${computerChoice}. `;
        let result;

        if (userChoice === computerChoice) {
            result = 'draw';
        } else if ((userChoice === 'rock' && computerChoice === 'scissors') || (userChoice === 'paper' && computerChoice === 'rock') || (userChoice === 'scissors' && computerChoice === 'paper')) {
            result = 'win';
            setUserScore(userScore + 1);
        } else {
            result = 'loss';
            setComputerScore(computerScore + 1);
        }

        if (result === 'win') {
            resultMessage += 'You win!';
        } else if (result === 'loss') {
            resultMessage += 'You lose.';
        } else {
            resultMessage += "It's a draw!";
        }
        setRpsResults(resultMessage);
    };

    const resetScore = () => {
        setUserScore(0);
        setComputerScore(0);
        setRpsResults('');
    };

    // --- State for Dice Roller ---
    const [diceValue, setDiceValue] = useState(6);
    const [isDiceRolling, setIsDiceRolling] = useState(false);

    const rollDice = () => {
        setIsDiceRolling(true);
        const newDiceValue = Math.floor(Math.random() * 6) + 1;
        setTimeout(() => {
            setDiceValue(newDiceValue);
            setIsDiceRolling(false);
        }, 500);
    };

    // --- State for Breathing Exercise ---
    const [breathingInstruction, setBreathingInstruction] = useState('Start');
    const [isBreathing, setIsBreathing] = useState(false);
    const [isBreathingIn, setIsBreathingIn] = useState(true);

    useEffect(() => {
        let interval;
        if (isBreathing) {
            interval = setInterval(() => {
                setIsBreathingIn(prev => !prev);
                setBreathingInstruction(prev => prev === 'Inhale...' ? 'Exhale...' : 'Inhale...');
            }, 6000);
        }
        return () => clearInterval(interval);
    }, [isBreathing]);

    const handleBreathingToggle = () => {
        if (isBreathing) {
            setIsBreathing(false);
            setBreathingInstruction('Start');
            setIsBreathingIn(true);
        } else {
            setIsBreathing(true);
            setBreathingInstruction('Inhale...');
            setIsBreathingIn(true);
        }
    };

    // --- State for Trivia Challenge ---
    const [triviaQuestion, setTriviaQuestion] = useState('');
    const [triviaAnswer, setTriviaAnswer] = useState('');
    const [showAnswer, setShowAnswer] = useState(false);

    const triviaQuestions = [
        { question: "What is the capital of Japan?", answer: "Tokyo" },
        { question: "Which planet is known as the 'Red Planet'?", answer: "Mars" },
        { question: "What is the largest ocean on Earth?", answer: "Pacific Ocean" },
        { question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
        { question: "How many continents are there?", answer: "Seven" },
        { question: "What is the chemical symbol for gold?", answer: "Au" }
    ];

    const getNewTriviaQuestion = () => {
        const randomIndex = Math.floor(Math.random() * triviaQuestions.length);
        const { question, answer } = triviaQuestions[randomIndex];
        setTriviaQuestion(question);
        setTriviaAnswer(answer);
        setShowAnswer(false);
    };

    useEffect(() => {
        getNewTriviaQuestion();
    }, []);

    const handleTriviaClick = () => {
        if (showAnswer) {
            getNewTriviaQuestion();
        } else {
            setShowAnswer(true);
        }
    };
    
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <div className={`flex flex-col items-center min-h-screen p-4 transition-colors duration-500 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
            <button
                onClick={toggleTheme}
                className="fixed top-4 right-4 z-50 p-2 rounded-full bg-gray-200 dark:bg-gray-800 shadow-md transition-transform transform-gpu hover:scale-110"
            >
                {isDarkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-purple-600" />}
            </button>
            
            <h1 className={`text-5xl sm:text-6xl font-bold mb-12 text-center bg-clip-text bg-gradient-to-r ${isDarkMode ? 'from-purple-400 to-indigo-600' : 'from-indigo-600 to-purple-800'} transition-all duration-500`}>
                Interactive Games & Activities
            </h1>

            {/* Daily Challenge */}
            <div className={`w-full max-w-lg p-6 mb-8 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} text-center`}>
                <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>Daily Challenge</h2>
                <p className={`text-center mb-6 font-semibold text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Today's Challenge: Win a game of Rock, Paper, Scissors!
                </p>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-green-500 rounded-full"></div>
                </div>
                <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Progress: 1/3 wins</p>
            </div>
            
            {/* Leaderboard Section */}
            <div className={`w-full max-w-lg p-6 mb-8 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} text-center`}>
                <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>Global Leaderboard</h2>
                <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>See how you rank against other players!</p>
                <button
                    onClick={addMockScore}
                    className="mb-4 px-4 py-2 rounded-xl font-bold text-sm bg-indigo-500 hover:bg-indigo-600 text-white transition-transform transform-gpu hover:scale-105"
                >
                    Add Mock Score
                </button>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                    {mockLeaderboard.map((user, index) => (
                        <div key={user.id} className={`flex justify-between items-center p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} transition-colors duration-300`}>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">{index + 1}. {user.name}</span>
                                <span className="text-lg">{user.flag}</span>
                            </div>
                            <span className="font-bold">{user.score} pts</span>
                        </div>
                    ))}
                </div>
                {myRank && (
                    <div className={`mt-4 p-3 rounded-lg border-2 border-dashed ${isDarkMode ? 'border-purple-400 text-purple-300' : 'border-purple-600 text-purple-600'} font-bold`}>
                        Your Rank: {myRank}
                    </div>
                )}
            </div>

            {/* New Games Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <TicTacToe />
                </div>
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <WordScramble />
                </div>
                
                {/* Number Guessing Game */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-xl font-bold mb-4 text-center ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>Number Guessing</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Guess a number between 1 and 100. Let's see how fast you can find it!</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
                        <input
                            type="number"
                            placeholder="Your guess..."
                            value={guessInput}
                            onChange={(e) => setGuessInput(e.target.value)}
                            disabled={!isGuessingGameActive}
                            className={`w-full sm:w-auto px-4 py-2 rounded-xl border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 ${isDarkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-200 text-gray-900'}`}
                        />
                        <button
                            onClick={checkGuess}
                            disabled={!isGuessingGameActive}
                            className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                        >
                            Submit Guess
                        </button>
                    </div>
                    <div className="text-center text-lg font-medium h-8 mb-4">
                        <span style={{ color: guessingMessage.includes('Congratulations') ? '#4ade80' : guessingMessage.includes('Game Over') ? '#f87171' : (isDarkMode ? '#e5e7eb' : '#1f2937') }}>
                            {guessingMessage}
                        </span>
                    </div>
                    {!isGuessingGameActive && (
                        <div className="flex justify-center">
                            <button onClick={initializeGuessingGame} className={`px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg ${isDarkMode ? 'bg-gray-600 hover:bg-gray-700 text-white' : 'bg-gray-300 hover:bg-gray-400 text-gray-800'}`}>
                                Play Again
                            </button>
                        </div>
                    )}
                </div>

                {/* Rock, Paper, Scissors */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-xl font-bold mb-4 text-center ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>Rock, Paper, Scissors</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Choose your move to play against the computer.</p>
                    <div className="flex justify-center gap-6 mb-4">
                        <button onClick={() => playGame('rock')} className="text-5xl p-4 bg-gray-200 hover:bg-indigo-300 rounded-full transition-colors duration-200 shadow-md">✊</button>
                        <button onClick={() => playGame('paper')} className="text-5xl p-4 bg-gray-200 hover:bg-indigo-300 rounded-full transition-colors duration-200 shadow-md">✋</button>
                        <button onClick={() => playGame('scissors')} className="text-5xl p-4 bg-gray-200 hover:bg-indigo-300 rounded-full transition-colors duration-200 shadow-md">✌️</button>
                    </div>
                    <div className="text-center text-lg font-medium mb-4">
                        <span style={{ color: rpsResults.includes('win') ? '#4ade80' : rpsResults.includes('lose') ? '#f87171' : rpsResults.includes('draw') ? '#facc15' : (isDarkMode ? '#e5e7eb' : '#1f2937') }}>
                            {rpsResults}
                        </span>
                    </div>
                    <div className="flex justify-center items-center text-lg">
                        <p className={`font-bold text-xl mr-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Score: {userScore} - {computerScore}</p>
                        <button onClick={resetScore} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-red-500 hover:bg-red-600 text-white">
                            Reset Score
                        </button>
                    </div>
                </div>

                {/* Dice Roller */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-xl font-bold mb-4 text-center ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>Dice Roller</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Click the button to roll a six-sided die.</p>
                    <div className="flex flex-col items-center justify-center gap-6">
                        <div className={`text-6xl w-24 h-24 flex items-center justify-center bg-gray-200 rounded-2xl text-gray-900 transition-transform duration-300 ${isDiceRolling ? 'animate-bounce' : ''}`}>
                            {diceValue}
                        </div>
                        <button onClick={rollDice} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white">
                            Roll the Dice
                        </button>
                    </div>
                </div>

                {/* Breathing Exercise */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-3xl font-bold mb-4 text-center ${isDarkMode ? 'text-teal-400' : 'text-teal-600'}`}>Relaxing Breathing</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Follow the circle to regulate your breathing and calm your mind.</p>
                    <div className="flex flex-col items-center justify-center gap-6">
                        <div className={`w-32 h-32 bg-indigo-600 rounded-full transition-all duration-[6000ms] ${isBreathing ? (isBreathingIn ? 'scale-150 bg-blue-500' : 'scale-100 bg-indigo-600') : ''}`}></div>
                        <div className={`text-xl font-bold ${isDarkMode ? 'text-teal-400' : 'text-teal-500'}`}>{breathingInstruction}</div>
                        <button onClick={handleBreathingToggle} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white">
                            {isBreathing ? 'Stop' : 'Start'}
                        </button>
                    </div>
                </div>

                {/* Trivia Challenge */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-3xl font-bold mb-4 text-center ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`}>Trivia Challenge</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Test your knowledge with a fun trivia question!</p>
                    <div className="flex flex-col items-center justify-center gap-6">
                        <p className={`text-center text-lg font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{triviaQuestion}</p>
                        <button onClick={handleTriviaClick} className="px-6 py-3 rounded-xl font-bold transition-transform transform-gpu hover:scale-105 shadow-lg bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white">
                            {showAnswer ? 'Next Question' : 'Show Answer'}
                        </button>
                        {showAnswer && <p className={`text-center text-lg font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{triviaAnswer}</p>}
                    </div>
                </div>

                {/* DIY Crafts: Pressed Flower Art */}
                <div className={`w-full p-6 rounded-xl border-2 shadow-lg transition-colors duration-500 ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                    <h2 className={`text-3xl font-bold mb-4 text-center ${isDarkMode ? 'text-pink-400' : 'text-pink-600'}`}>DIY Craft: Pressed Flower Art</h2>
                    <p className={`text-center mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Create beautiful and lasting art with your favorite flowers! Follow these simple steps to press them at home.</p>
                    <div className="flex flex-col items-center justify-center gap-6">
                        <img src="https://placehold.co/400x250/5B21B6/FFFFFF?text=Pressed+Flower+Art" alt="Image of pressed flowers" className="rounded-xl mb-4 w-full max-w-sm h-auto" />
                        <ol className={`list-decimal list-inside space-y-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            <li>
                                <span className={`font-semibold text-lg ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Choose Your Flowers:</span> Select fresh, dry flowers that are not too thick. Roses and carnations are difficult, while daisies and pansies are ideal.
                            </li>
                            <li>
                                <span className={`font-semibold text-lg ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Prepare for Pressing:</span> Gently place the flowers face down on a piece of parchment paper. Ensure they do not overlap. Cover them with a second sheet of parchment paper.
                            </li>
                            <li>
                                <span className={`font-semibold text-lg ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Press Them:</span> Place the parchment paper between the pages of a heavy book. Add more weight on top of the book.
                            </li>
                            <li>
                                <span className={`font-semibold text-lg ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Wait for It:</span> Leave the flowers to press for 2-4 weeks. Patience is key! Check on them periodically. Once they feel dry and crisp, they are ready.
                            </li>
                            <li>
                                <span className={`font-semibold text-lg ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>Create Your Art:</span> Carefully remove the pressed flowers and use them to create beautiful art, bookmarks, or decorations.
                            </li>
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickGames;
