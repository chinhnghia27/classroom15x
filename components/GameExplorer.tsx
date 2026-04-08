'use client';

import React, { useState } from 'react';
import { Game } from '@/lib/types';
import BentoGrid from './BentoGrid';
import GamePlayer from './GamePlayer';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GameExplorerProps {
  initialGames: Game[];
}

export default function GameExplorer({ initialGames }: GameExplorerProps) {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <>
      <BentoGrid games={initialGames} onGameClick={setSelectedGame} />

      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/90 backdrop-blur-sm"
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-5xl bg-slate-900 rounded-[32px] overflow-hidden shadow-2xl border border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedGame(null)}
                className="absolute top-4 right-4 z-[110] p-2 bg-slate-800/50 hover:bg-slate-700 text-white rounded-full transition-colors backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[90vh] overflow-y-auto custom-scrollbar">
                <div className="p-4 md:p-8">
                  <GamePlayer game={selectedGame} />
                  
                  <div className="mt-8 bg-slate-800/50 p-6 md:p-8 rounded-[24px] border border-slate-700/50">
                    <h2 className="text-2xl font-display font-bold text-white mb-4">About {selectedGame.title}</h2>
                    <p className="text-slate-400 leading-relaxed mb-6">
                      {selectedGame.description}
                    </p>
                    
                    <h3 className="text-lg font-bold text-white mb-2">How to Play</h3>
                    <p className="text-slate-400 leading-relaxed">
                      {selectedGame.instructions}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {selectedGame.tags.split(',').map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-slate-700 text-slate-300 text-xs font-semibold rounded-full border border-slate-600">
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
