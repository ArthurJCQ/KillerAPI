export type PlayerStatus = 'ALIVE' | 'DYING' | 'KILLED' | 'SPECTATING';

export interface Player {
  id: number;
  name: string;
  status: PlayerStatus;
  avatar: string;
  hasAtLeastOneMission: boolean;
  points?: number;
}

export type TargetPlayer = Pick<Player, 'id' | 'name' | 'avatar'>;
