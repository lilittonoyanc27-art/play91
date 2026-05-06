/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ExerciseView from './ExerciseView';
import LlevarTraerConjugation from './LlevarTraerConjugation';
import MazeGame3D from './MazeGame3D';
import { LLEVAR_TRAER_LESSON } from './lessons';
import { Trophy, Gamepad2, UserCircle2, Swords, Layers, BookOpen } from 'lucide-react';
import { GameMode } from './types';

export default function App() {
  const [screen, setScreen] = useState<GameMode>(GameMode.LEARN);
  const [showMenu, setShowMenu] = useState(true);

  const startCompetition = () => {
    setScreen(GameMode.COMPETE);
    setShowMenu(false);
  };

  const start3D = () => {
    setScreen(GameMode.MAZE_3D);
    setShowMenu(false);
  };

  return (
    <div className="min-h-screen w-full relative">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-arena-cyan rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-arena-orange rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <AnimatePresence mode="wait">
          {showMenu && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <header className="text-center space-y-4">
                 <motion.div 
                   animate={{ rotate: [0, 5, -5, 0] }}
                   transition={{ repeat: Infinity, duration: 4 }}
                   className="inline-block p-5 bg-arena-yellow rounded-[24px] shadow-2xl relative"
                 >
                    <Trophy className="w-16 h-16 text-slate-900" />
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center font-black text-slate-900 border-2 border-slate-900">!</div>
                 </motion.div>
                 <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter drop-shadow-2xl">
                    <span className="text-white">ԳՈՌ</span> 
                    <span className="text-arena-yellow mx-2">VS</span> 
                    <span className="text-white">ԳԱՅԱՆԵ</span>
                 </h1>
                 <p className="text-arena-light text-2xl font-black uppercase tracking-[0.3em] italic">
                    Llevar & Traer • Մրցույթ
                 </p>
              </header>

              <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
                <button 
                  onClick={() => { setScreen(GameMode.LEARN); setShowMenu(false); }}
                  className="stadium-card p-8 flex items-center gap-8 group hover:scale-[1.02] active:scale-95 transition-all text-left"
                >
                  <div className="w-20 h-20 bg-arena-cyan rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white italic uppercase leading-none mb-1">ՍՈՎՈՐԻՐ</h2>
                    <p className="text-arena-light font-bold">Խոնարհում և օրինակներ</p>
                  </div>
                </button>

                <button 
                  onClick={startCompetition}
                  className="stadium-card p-8 flex items-center gap-8 group hover:scale-[1.02] active:scale-95 transition-all text-left border-arena-yellow/50"
                >
                  <div className="w-20 h-20 bg-arena-orange rounded-2xl flex items-center justify-center shadow-lg group-hover:-rotate-6 transition-transform">
                    <Swords className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white italic uppercase leading-none mb-1">ՄՐՑՈՒՅԹ</h2>
                    <p className="text-arena-light font-bold">ԳՈՌ ընդդեմ ԳԱՅԱՆԵ</p>
                  </div>
                </button>

                <button 
                  onClick={start3D}
                  className="stadium-card p-8 flex items-center gap-8 group hover:scale-[1.02] active:scale-95 transition-all text-left border-white/20"
                >
                  <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Layers className="w-10 h-10 text-slate-900" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white italic uppercase leading-none mb-1">3D ԽԱՂ</h2>
                    <p className="text-arena-light font-bold">Անցիր լաբիրինթը և գտիր բառերը</p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {!showMenu && screen === GameMode.LEARN && (
            <motion.div key="learn" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <LlevarTraerConjugation onStart={() => setScreen(GameMode.COMPETE)} />
              <button 
                onClick={() => setShowMenu(true)}
                className="mt-8 text-arena-light font-black uppercase text-xs tracking-widest hover:text-white transition-colors block mx-auto py-4"
              >
                ← ՀԵՏ ԴԵՊԻ ԳԼԽԱՎՈՐ
              </button>
            </motion.div>
          )}

          {!showMenu && screen === GameMode.COMPETE && (
            <motion.div key="compete" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <ExerciseView 
                lesson={LLEVAR_TRAER_LESSON} 
                onBack={() => setShowMenu(true)} 
              />
            </motion.div>
          )}

          {!showMenu && screen === GameMode.MAZE_3D && (
            <motion.div key="maze" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <MazeGame3D onBack={() => setShowMenu(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="py-12 text-center opacity-30 mt-20">
         <p className="text-[10px] font-black uppercase tracking-[0.5em] flex items-center justify-center gap-2">
            <Gamepad2 className="w-4 h-4" /> &copy; 2024 STADIUM ARENA • GOR VS GAYANE
         </p>
      </footer>
    </div>
  );
}
