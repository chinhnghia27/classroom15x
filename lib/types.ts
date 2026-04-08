export interface Game {
  id: string;
  title: string;
  description: string;
  instructions: string;
  category: string;
  thumb: string;
  url: string;
  width: string;
  height: string;
  tags: string;
  size?: 'small' | 'medium' | 'large'; // Custom field for Bento Grid
}

export interface GameMonetizeResponse {
  [key: string]: any; // The API returns an array of games
}
