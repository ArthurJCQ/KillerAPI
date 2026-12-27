import { Alert, Text, TouchableOpacity, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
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
  const { t } = useTranslation();

  const handleKickPlayer = (player: Player) => {
    Alert.alert(
      t('pending_room.settings.kick_confirm_in_game.title'),
      t('pending_room.settings.kick_confirm_in_game.message', {
        playerName: player.name,
      }),
      [
        {
          text: t('pending_room.settings.kick_confirm_in_game.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.kick_confirm_in_game.confirm'),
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
      <Text style={styles.sectionTitle}>{t('in_game.settings.admin')}</Text>
      <View style={styles.adminCard}>
        <View style={styles.adminHeader}>
          <Text style={styles.adminTitle}>
            {t('in_game.settings.player_management')}
          </Text>
        </View>

        <Text style={styles.adminDescription}>
          {t('in_game.settings.player_management_desc')}
        </Text>

        <View style={styles.playersSection}>
          {players.map((player) => (
            <View key={player.id} style={styles.playerCard}>
              <Avatar avatarId={player.avatar} size={50} />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{player.name}</Text>
                <Text style={styles.playerStatus}>
                  {player.status === 'ALIVE'
                    ? t('in_game.settings.player_alive')
                    : t('in_game.settings.player_killed')}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.kickButton}
                onPress={() => handleKickPlayer(player)}
                disabled={kickPlayer.isPending}
              >
                <Text style={styles.kickButtonText}>
                  {kickPlayer.isPending
                    ? t('in_game.settings.kicking')
                    : t('in_game.settings.kick')}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
