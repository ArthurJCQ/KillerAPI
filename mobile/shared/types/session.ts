import { type Player } from './player';

export interface Session {
  id: number;
  email: string | null;
  name: string;
  avatar: string;
  players: Player[];
  currentPlayer: Player | null;
  expoPushToken?: string;
}
