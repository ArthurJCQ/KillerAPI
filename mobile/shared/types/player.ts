import { type Mission } from './mission';
import { type Room } from './room';

export type PlayerStatus = 'ALIVE' | 'DYING' | 'KILLED' | 'SPECTATING';

export interface Player {
  id: number;
  name: string;
  status: PlayerStatus;
  room: Room | null;
  target: TargetPlayer | null;
  assignedMission: Mission | null;
  avatar: string;
  expoPushToken?: string;
  points: number;
  missionSwitchUsed: boolean;
  isAdmin: boolean;
  isMaster: boolean;
  authoredMissions: Mission[];
  hasAtLeastOneMission: boolean;
}

export type TargetPlayer = Pick<Player, 'id' | 'name' | 'avatar'>;
