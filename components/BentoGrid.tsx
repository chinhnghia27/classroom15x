'use client';

import React from 'react';
import { Game } from '@/lib/types';
import GameCard from './GameCard';

interface BentoGridProps {
  games: Game[];
  onGameClick: (game: Game) => void;
}

export default function BentoGrid({ games, onGameClick }: BentoGridProps) {
  return (
    <div className="bento-grid">
      {games.map((game) => (
        <GameCard key={game.id} game={game} onClick={onGameClick} />
      ))}
    </div>
  );
}
