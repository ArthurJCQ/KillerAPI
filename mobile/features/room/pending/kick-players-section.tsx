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
      t('pending_room.settings.kick_confirm.title'),
      t('pending_room.settings.kick_confirm.message', {
        playerName: player.name,
      }),
      [
        {
          text: t('pending_room.settings.kick_confirm.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.kick_confirm.confirm'),
          style: 'destructive',
          onPress: () => {
            trackEvent.track('Player Kicked', {
              from: 'pending_room_settings',
            });
            kickPlayer.mutate(player.id, { onError: handleError });
          },
        },
      ],
    );
  };

  return (
    <View style={styles.adminSection}>
      <Text style={styles.sectionTitle}>
        {t('pending_room.settings.admin')}
      </Text>

      <View style={styles.adminCard}>
        <View style={styles.adminHeader}>
          <Text style={styles.adminTitle}>
            {t('pending_room.settings.player_management')}
          </Text>
        </View>

        <Text style={styles.adminDescription}>
          {t('pending_room.settings.player_management_desc')}
        </Text>

        <View style={styles.playersSection}>
          {players.map((player) => (
            <View key={player.id} style={styles.playerKickCard}>
              <Avatar avatarId={player.avatar} size={50} />
              <View style={styles.playerInfoToKick}>
                <Text style={styles.playerNameToKick}>{player.name}</Text>
                <Text style={styles.playerStatus}>
                  {player.hasAtLeastOneMission
                    ? t('pending_room.settings.mission_added')
                    : t('pending_room.settings.no_mission')}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.kickButton}
                onPress={() => handleKickPlayer(player)}
                disabled={kickPlayer.isPending}
              >
                <Text style={styles.kickButtonText}>
                  {kickPlayer.isPending
                    ? t('pending_room.settings.kicking')
                    : t('pending_room.settings.kick')}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
