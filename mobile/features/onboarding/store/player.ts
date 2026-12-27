import { create } from 'zustand';

import { type Player } from '@/shared/types/player';

interface PlayerStore {
  player: Partial<Player> | null;
  updatePlayer: (player: Partial<Player>) => void;
}

export const usePlayerStore = create<PlayerStore>((set) => ({
  player: { avatar: 'mummy' },
  updatePlayer: (player: Partial<Player>) =>
    set((state) => ({ player: { ...state.player, ...player } })),
}));

export function selectPlayer(state: PlayerStore) {
  return state.player;
}

export function selectUpdatePlayer(state: PlayerStore) {
  return state.updatePlayer;
}
