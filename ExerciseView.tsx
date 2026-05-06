/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson, ExerciseType, GameMode } from './types';
import { X, Trophy, AlertCircle, CheckCircle2, UserCircle2, Send, Sword, Shield, Zap } from 'lucide-react';

interface ExerciseViewProps {
  lesson: Lesson;
  onBack: () => void;
}

export default function ExerciseView({ lesson, onBack }: ExerciseViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gorScore, setGorScore] = useState(0);
  const [gayaneScore, setGayaneScore] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<'gor' | 'gayane'>('gor');
  const [isGameOver, setIsGameOver] = useState(false);

  const currentExercise = lesson.exercises[currentIndex];
  const isLast = currentIndex === lesson.exercises.length - 1;

  useEffect(() => {
    if (currentExercise) {
      if (currentExercise.type === ExerciseType.SENTENCE_BUILDER) {
        setAvailableWords([...currentExercise.options].sort(() => Math.random() - 0.5));
        setSelectedWords([]);
      } else {
        setSelectedOption(null);
      }
      setShowResult(false);
      setIsCorrect(null);
    }
  }, [currentIndex]);

  const handleWordClick = (word: string, fromAvailable: boolean) => {
    if (showResult) return;
    if (fromAvailable) {
      setSelectedWords([...selectedWords, word]);
      setAvailableWords(prev => {
        const idx = prev.indexOf(word);
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      });
    } else {
      setAvailableWords([...availableWords, word]);
      setSelectedWords(prev => {
        const idx = prev.indexOf(word);
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      });
    }
  };

  const checkAnswer = (answer: string) => {
    if (showResult) return;
    
    let isRight = false;
    if (currentExercise.type === ExerciseType.MULTIPLE_CHOICE) {
      setSelectedOption(answer);
      isRight = answer === currentExercise.answer;
    } else {
      isRight = answer === currentExercise.answer;
    }

    setIsCorrect(isRight);
    setShowResult(true);

    if (isRight) {
      if (currentPlayer === 'gor') setGorScore(s => s + 1);
      else setGayaneScore(s => s + 1);
    }

    setTimeout(() => {
      if (isLast) {
        setIsGameOver(true);
      } else {
        setCurrentIndex(v => v + 1);
        setCurrentPlayer(v => v === 'gor' ? 'gayane' : 'gor');
      }
    }, 2000);
  };

  if (isGameOver) {
    const winner = gorScore > gayaneScore ? 'ԳՈՌԸ' : gayaneScore > gorScore ? 'ԳԱՅԱՆԵՆ' : 'ՈՉ-ՈՔ';
    const winnerStyle = gorScore > gayaneScore ? 'text-arena-cyan' : gayaneScore > gorScore ? 'text-arena-orange' : 'text-arena-yellow';

    return (
      <div className="text-center space-y-10 py-12">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-48 h-48 bg-slate-800 rounded-full flex items-center justify-center mx-auto border-8 border-arena-yellow shadow-[0_0_50px_rgba(255,179,0,0.3)]"
        >
          <Trophy className="w-24 h-24 text-arena-yellow" />
        </motion.div>
        
        <div className="space-y-4">
          <h2 className={`text-7xl md:text-8xl font-black italic uppercase leading-none drop-shadow-lg ${winnerStyle}`}>
            {winner === 'ՈՉ-ՈՔ' ? winner : `${winner} ՀԱՂԹԵՑ!`}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto">
          <div className="stadium-card p-8 border-arena-cyan/30 bg-arena-cyan/5">
            <p className="text-arena-cyan font-black uppercase text-xs tracking-widest mb-2 font-display">ԳՈՌ</p>
            <div className="text-7xl font-black text-white">{gorScore}</div>
          </div>
          <div className="stadium-card p-8 border-arena-orange/30 bg-arena-orange/5">
            <p className="text-arena-orange font-black uppercase text-xs tracking-widest mb-2 font-display">ԳԱՅԱՆԵ</p>
            <div className="text-7xl font-black text-white">{gayaneScore}</div>
          </div>
        </div>

        <button onClick={onBack} className="btn-stadium btn-next w-full max-w-sm">
          ՀԵՏ ԴԵՊԻ ՄԵՆՅՈՒ
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      {/* Player Stats */}
      <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-[32px] border-2 border-white/5">
        <div className={`flex items-center gap-4 px-6 py-3 rounded-2xl transition-all ${currentPlayer === 'gor' ? 'bg-arena-cyan ring-4 ring-arena-cyan/30 scale-105' : 'opacity-40'}`}>
          <div className="bg-white/20 p-2 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="block text-[10px] font-black uppercase tracking-widest text-white/70">ԳՈՌ</span>
            <span className="text-2xl font-black text-white leading-none">{gorScore}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
           <span className="text-arena-yellow font-black text-xl italic uppercase tracking-tighter">DATA {currentIndex + 1} / {lesson.exercises.length}</span>
           <div className="w-32 h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
              <motion.div 
                className="h-full bg-arena-yellow"
                animate={{ width: `${(currentIndex / lesson.exercises.length) * 100}%` }}
              />
           </div>
        </div>

        <div className={`flex items-center gap-4 px-6 py-3 rounded-2xl transition-all ${currentPlayer === 'gayane' ? 'bg-arena-orange ring-4 ring-arena-orange/30 scale-105' : 'opacity-40'}`}>
          <div className="text-right">
            <span className="block text-[10px] font-black uppercase tracking-widest text-white/70">ԳԱՅԱՆԵ</span>
            <span className="text-2xl font-black text-white leading-none">{gayaneScore}</span>
          </div>
          <div className="bg-white/20 p-2 rounded-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className={`stadium-card p-10 md:p-14 border-t-[12px] ${currentPlayer === 'gor' ? 'border-t-arena-cyan' : 'border-t-arena-orange'}`}
        >
          <div className="space-y-10">
             <div className="text-center space-y-4">
                <div className={`inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${currentPlayer === 'gor' ? 'bg-arena-cyan/20 text-arena-cyan border border-arena-cyan/30' : 'bg-arena-orange/20 text-arena-orange border border-arena-orange/30'}`}>
                   {currentPlayer === 'gor' ? 'ԳՈՌԻ ՀԵՐԹՆ Է' : 'ԳԱՅԱՆԵԻ ՀԵՐԹՆ Է'}
                </div>
                <h3 className="text-4xl md:text-5xl font-black leading-tight italic uppercase tracking-tighter">
                  {currentExercise.question}
                </h3>
                {currentExercise.translation && (
                  <p className="text-arena-light font-bold italic text-xl">
                    {currentExercise.translation}
                  </p>
                )}
             </div>

             {currentExercise.type === ExerciseType.MULTIPLE_CHOICE ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentExercise.options.map((opt) => (
                    <button
                      key={opt}
                      disabled={showResult}
                      onClick={() => checkAnswer(opt)}
                      className={`p-6 rounded-[24px] border-4 text-2xl font-black transition-all flex items-center justify-between group transform active:scale-[0.98] ${
                        selectedOption === opt
                          ? isCorrect 
                            ? 'bg-green-500 border-green-600 shadow-[0_8px_0_0_rgba(22,163,74,1)]'
                            : 'bg-red-500 border-red-600 shadow-[0_8px_0_0_rgba(220,38,38,1)]'
                          : 'bg-slate-700/50 border-slate-600 border-b-8 hover:translate-y-1 hover:border-b-4'
                      }`}
                    >
                      <span className="uppercase italic">{opt}</span>
                      {selectedOption === opt && (
                        isCorrect ? <CheckCircle2 className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />
                      )}
                    </button>
                  ))}
               </div>
             ) : (
               <div className="space-y-10">
                  <div className="min-h-[140px] p-8 bg-black/30 rounded-[40px] border-4 border-dashed border-white/5 flex flex-wrap gap-4 items-center justify-center">
                    {selectedWords.length === 0 && <span className="text-white/10 font-black uppercase tracking-[0.3em]">Input Required</span>}
                    {selectedWords.map((word, idx) => (
                      <motion.button
                        layout
                        key={`sel-${idx}`}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        onClick={() => handleWordClick(word, false)}
                        className={`btn-stadium py-3 px-8 text-xl ${currentPlayer === 'gor' ? 'btn-cyan' : 'btn-orange'}`}
                      >
                        {word}
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 justify-center">
                    {availableWords.map((word, idx) => (
                      <motion.button
                        layout
                        key={`pool-${idx}`}
                        whileHover={{ y: -5 }}
                        onClick={() => handleWordClick(word, true)}
                        className="bg-slate-700/50 border-b-4 border-slate-600 text-white px-6 py-3 rounded-xl font-bold text-lg hover:bg-slate-700 hover:border-b-2"
                      >
                        {word}
                      </motion.button>
                    ))}
                  </div>

                  <div className="flex justify-center">
                    <button
                      onClick={() => checkAnswer(selectedWords.join(' '))}
                      disabled={selectedWords.length === 0 || showResult}
                      className={`btn-stadium btn-next flex items-center gap-4 ${showResult ? 'opacity-50' : ''}`}
                    >
                      {showResult ? (isCorrect ? <CheckCircle2 /> : <AlertCircle />) : <Send />}
                      ՍՏՈՒԳԵԼ
                    </button>
                  </div>
               </div>
             )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
