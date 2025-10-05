'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoonIcon, SunIcon, RefreshIcon } from '@heroicons/react/24/solid';

type Player = 'X' | 'O' | null;
type Board = Player[];

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6] // Diagonals
];

export default function EpicTicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const checkWinner = (board: Board): Player => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return board.every(cell => cell !== null) ? 'O' : null;
  };

  const computerMove = (board: Board): number => {
    const emptyCells = board.reduce((acc, cell, index) => 
      cell === null ? [...acc, index] : acc, [] as number[]);
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      setScores(prev => ({
        ...prev,
        [newWinner]: prev[newWinner] + 1
      }));
    } else {
      setCurrentPlayer('O');
      setTimeout(() => {
        const computerMoveIndex = computerMove(newBoard);
        const computerBoard = [...newBoard];
        computerBoard[computerMoveIndex] = 'O';
        setBoard(computerBoard);

        const computerWinner = checkWinner(computerBoard);
        if (computerWinner) {
          setWinner(computerWinner);
          setScores(prev => ({
            ...prev,
            [computerWinner]: prev[computerWinner] + 1
          }));
        } else {
          setCurrentPlayer('X');
        }
      }, 500);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  return (
    <div className={`min-h-screen p-4 flex items-center justify-center transition-all duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md w-full"
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">🎮 Epic Tic Tac Toe</h1>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {darkMode ? <SunIcon className="h-6 w-6 text-yellow-500" /> : <MoonIcon className="h-6 w-6 text-purple-500" />}
          </motion.button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <h2 className="text-xl">X Wins</h2>
            <p className="text-3xl font-bold">{scores.X}</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <h2 className="text-xl">Current</h2>
            <p className="text-3xl font-bold">{currentPlayer}</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <h2 className="text-xl">O Wins</h2>
            <p className="text-3xl font-bold">{scores.O}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <AnimatePresence>
            {board.map((cell, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => handleCellClick(index)}
                className={`
                  h-24 flex items-center justify-center text-6xl 
                  rounded-xl cursor-pointer transition-all duration-300
                  ${cell === 'X' ? 'bg-blue-500 text-white' : ''}
                  ${cell === 'O' ? 'bg-red-500 text-white' : ''}
                  ${!cell ? 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600' : ''}
                `}
              >
                {cell}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {winner && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold">
              {winner === 'O' ? '🤖 Компьютер победил!' : '🏆 Вы победили!'}
            </h2>
          </motion.div>
        )}

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetGame}
          className="
            w-full p-4 bg-gradient-to-r from-blue-500 to-purple-500 
            text-white rounded-xl flex items-center justify-center
          "
        >
          <RefreshIcon className="h-6 w-6 mr-2" /> Начать заново
        </motion.button>
      </motion.div>
    </div>
  );
}