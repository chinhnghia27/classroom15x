import { Game } from './types';

const API_URL = 'https://gamemonetize.com/rssfeed.php?format=json&category=All&type=newest&feedtype=data&limit=100';

export async function fetchGames(): Promise<Game[]> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch games');
    const data = await response.json();
    
    // GameMonetize returns an array of games directly
    return data.map((game: any, index: number) => ({
      id: game.id || `game-${index}`,
      title: game.title,
      description: game.description,
      instructions: game.instructions,
      category: game.category,
      thumb: game.thumb,
      url: game.url,
      width: game.width,
      height: game.height,
      tags: game.tags,
      // Randomly assign sizes for Bento Grid
      size: getRandomSize(),
    }));
  } catch (error) {
    console.error('Error fetching games:', error);
    return [];
  }
}

function getRandomSize(): 'small' | 'medium' | 'large' {
  const rand = Math.random();
  if (rand < 0.7) return 'small'; // 1x1
  if (rand < 0.9) return 'medium'; // 2x1
  return 'large'; // 2x2
}
