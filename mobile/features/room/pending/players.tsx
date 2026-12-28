import { Text, View } from 'react-native';

import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { type Player } from '@/shared/types/player';

import { useGetRoom } from '../hooks/use-get-room';

import { styles } from './players.styles';

interface PlayersProps {
  roomId: string;
}

export function Players({ roomId }: PlayersProps) {
  const room = useGetRoom(roomId);
  const session = useGetSession();
  const hasPlayersAtLeastOneMission = (hasAtLeastOneMission: boolean) => {
    if (hasAtLeastOneMission) {
      return m.pending_room_players_has_mission();
    }

    return m.pending_room_players_no_mission();
  };

  const isPlayerReady = (player: Player) => {
    if (!room.data?.isGameMastered) {
      return player.hasAtLeastOneMission;
    }
    return true;
  };

  return (
    <View style={styles.playersSection}>
      <Text style={styles.sectionTitle}>{m.pending_room_players_title()}</Text>
      <Text style={styles.sectionDescription}>
        {m.pending_room_players_description()}
      </Text>

      <View style={styles.playersContainer}>
        {room.data?.players.map((player: Player) => {
          const ready = isPlayerReady(player);
          return (
            <View key={player.id} style={styles.playerCard}>
              <Avatar avatarId={player.avatar} size={80} />
              <View style={styles.playerInfo}>
                <View style={styles.playerNameContainer}>
                  <Text style={styles.playerName}>{player.name}</Text>
                  {player.id === room.data?.admin.id && (
                    <Text style={styles.adminBadge}>{m.common_admin()}</Text>
                  )}
                  {player.id === session.data?.currentPlayer?.id && (
                    <Text style={styles.youBadge}>{m.common_you()}</Text>
                  )}
                  {!room.data?.isGameMastered && (
                    <View
                      style={[
                        styles.readyBadge,
                        ready
                          ? styles.readyBadgeActive
                          : styles.readyBadgeInactive,
                      ]}
                    >
                      <View
                        style={[
                          styles.readyIndicator,
                          ready
                            ? styles.readyIndicatorActive
                            : styles.readyIndicatorInactive,
                        ]}
                      />
                      <Text
                        style={[
                          styles.readyText,
                          ready
                            ? styles.readyTextActive
                            : styles.readyTextInactive,
                        ]}
                      >
                        {ready
                          ? m.pending_room_players_ready()
                          : m.pending_room_players_not_ready()}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={styles.playerStatus}>
                  {hasPlayersAtLeastOneMission(player.hasAtLeastOneMission)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
