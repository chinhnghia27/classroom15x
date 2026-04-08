'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Game } from '@/lib/types';
import { Play } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onClick: (game: Game) => void;
}

export default function GameCard({ game, onClick }: GameCardProps) {
  const sizeClasses = {
    small: 'col-span-1 row-span-1',
    medium: 'col-span-2 row-span-1',
    large: 'col-span-2 row-span-2',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={() => onClick(game)}
      className={`${sizeClasses[game.size || 'small']} relative group cursor-pointer overflow-hidden rounded-2xl bg-slate-800/50 border border-slate-700/50 shadow-lg shadow-black/20 hover:shadow-indigo-500/20 transition-all duration-300`}
    >
      <div className="relative w-full h-full aspect-square md:aspect-auto md:h-full">
        <Image
          src={game.thumb}
          alt={game.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h3 className="text-white font-bold text-lg leading-tight mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            {game.title}
          </h3>
          <div className="flex items-center gap-2 text-indigo-300 text-xs font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
            <span className="bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/30">
              {game.category}
            </span>
          </div>
        </div>

        {/* Play Button Icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
          <Play className="w-8 h-8 text-white fill-white" />
        </div>
      </div>
    </motion.div>
  );
}
