import React from 'react';
import GameExplorer from '@/components/GameExplorer';
import { fetchGames } from '@/lib/api';

export default async function HomePage() {
  const games = await fetchGames();

  return (
    <main className="max-w-[100vw] overflow-x-hidden p-4 md:p-8">
      <GameExplorer initialGames={games} />
    </main>
  );
}
