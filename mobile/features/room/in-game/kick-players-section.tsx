import { Alert, Text, TouchableOpacity, View } from 'react-native';

import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useKickPlayer } from '../hooks/use-kick-player';

import { styles } from './settings.styles';

interface KickPlayersSectionProps {
  players: Player[];
}

export function KickPlayersSection({ players }: KickPlayersSectionProps) {
  const { handleError } = useErrorHandler();
  const kickPlayer = useKickPlayer();
  const handleKickPlayer = (player: Player) => {
    Alert.alert(
      m.pending_room_settings_kick_confirm_in_game_title(),
      m.pending_room_settings_kick_confirm_in_game_message({
        playerName: player.name,
      }),
      [
        {
          text: m.pending_room_settings_kick_confirm_in_game_cancel(),
          style: 'cancel',
        },
        {
          text: m.pending_room_settings_kick_confirm_in_game_confirm(),
          style: 'destructive',
          onPress: () => {
            trackEvent.track('Player Kicked', { from: 'in_game_settings' });
            kickPlayer.mutate(player.id, { onError: handleError });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.adminSection}>
      <Text style={styles.sectionTitle}>{m.in_game_settings_admin()}</Text>
      <View style={styles.adminCard}>
        <View style={styles.adminHeader}>
          <Text style={styles.adminTitle}>
            {m.in_game_settings_player_management()}
          </Text>
        </View>

        <Text style={styles.adminDescription}>
          {m.in_game_settings_player_management_desc()}
        </Text>

        <View style={styles.playersSection}>
          {players.map((player) => (
            <View key={player.id} style={styles.playerCard}>
              <Avatar avatarId={player.avatar} size={50} />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerStatus}>
                  {player.status === 'ALIVE'
                    ? m.in_game_settings_player_alive()
                    : m.in_game_settings_player_killed()}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.kickButton}
                onPress={() => handleKickPlayer(player)}
                disabled={kickPlayer.isPending}
              >
                <Text style={styles.kickButtonText}>
                  {kickPlayer.isPending
                    ? m.in_game_settings_kicking()
                    : m.in_game_settings_kick()}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
