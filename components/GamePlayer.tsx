'use client';

import React, { useState, useRef } from 'react';
import { Maximize, ThumbsUp, ThumbsDown, Share2, Flag } from 'lucide-react';
import { Game } from '@/lib/types';
import Image from 'next/image';

interface GamePlayerProps {
  game: Game;
}

export default function GamePlayer({ game }: GamePlayerProps) {
  const [isLiked, setIsLiked] = useState<boolean | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="w-full">
      {/* Game Container */}
      <div 
        ref={containerRef}
        className="relative aspect-video bg-black rounded-[24px] overflow-hidden shadow-2xl group border border-slate-800"
      >
        <iframe
          src={game.url}
          className="w-full h-full border-none"
          allow="fullscreen"
          title={game.title}
        />
        
        {/* Fullscreen Toggle Overlay */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={toggleFullscreen}
            className="bg-slate-900/60 backdrop-blur-md p-3 rounded-2xl text-white hover:bg-slate-900/80 transition-colors border border-white/10"
          >
            <Maximize className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Game Info Bar */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-800/50 p-6 rounded-[24px] border border-slate-700/50 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 relative rounded-2xl overflow-hidden shadow-md border border-slate-700">
            <Image 
              src={game.thumb} 
              alt={game.title} 
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-white leading-tight">{game.title}</h1>
            <p className="text-slate-400 text-sm font-medium">Category: <span className="text-indigo-400">{game.category}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-700">
            <button 
              onClick={() => setIsLiked(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${isLiked === true ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-700/50'}`}
            >
              <ThumbsUp className={`w-5 h-5 ${isLiked === true ? 'fill-white' : ''}`} />
              <span className="font-bold">Like</span>
            </button>
            <div className="w-px h-6 bg-slate-700 self-center mx-1"></div>
            <button 
              onClick={() => setIsLiked(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${isLiked === false ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-700/50'}`}
            >
              <ThumbsDown className={`w-5 h-5 ${isLiked === false ? 'fill-white' : ''}`} />
            </button>
          </div>

          <button className="p-3 text-slate-400 hover:bg-slate-800 rounded-2xl transition-colors border border-slate-700">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
