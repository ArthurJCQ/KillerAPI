import { useTranslation } from '@miskoune/translate';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { type Player } from '@/shared/types/player';

import { useGetRoom } from '../hooks/useGetRoom';

interface PlayersProps {
  roomId: string;
}

export function Players({ roomId }: PlayersProps) {
  const room = useGetRoom(roomId);
  const session = useGetSession();
  const { t } = useTranslation();

  const hasPlayersAtLeastOneMission = (hasAtLeastOneMission: boolean) => {
    if (hasAtLeastOneMission) {
      return t('pending_room.players.has_mission');
    }

    return t('pending_room.players.no_mission');
  };

  const isPlayerReady = (player: Player) => {
    // In free-for-all mode, player is ready if they have at least one mission
    if (!room.data?.isGameMastered) {
      return player.hasAtLeastOneMission;
    }
    // In game master mode, all players are always ready
    return true;
  };

  return (
    <View style={styles.playersSection}>
      <Text style={styles.sectionTitle}>{t('pending_room.players.title')}</Text>
      <Text style={styles.sectionDescription}>
        {t('pending_room.players.description')}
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
                    <Text style={styles.adminBadge}>{t('common.admin')}</Text>
                  )}
                  {player.id === session.data?.currentPlayer?.id && (
                    <Text style={styles.youBadge}>{t('common.you')}</Text>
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
                          ? t('pending_room.players.ready')
                          : t('pending_room.players.not_ready')}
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

const styles = StyleSheet.create({
  playersSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 15,
  },
  playersContainer: {
    gap: 12,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerInfo: {
    flex: 1,
    marginLeft: 15,
  },
  playerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  playerName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    flexShrink: 1,
  },
  adminBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
    backgroundColor: COLORS.primaryBackgroundColor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  youBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    backgroundColor: COLORS.buttonSecondaryColor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  playerStatus: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
  },
  readyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 4,
  },
  readyBadgeActive: {
    backgroundColor: '#E8F5E9',
  },
  readyBadgeInactive: {
    backgroundColor: '#FFEBEE',
  },
  readyIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  readyIndicatorActive: {
    backgroundColor: '#4CAF50',
  },
  readyIndicatorInactive: {
    backgroundColor: '#F44336',
  },
  readyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  readyTextActive: {
    color: '#2E7D32',
  },
  readyTextInactive: {
    color: '#C62828',
  },
});
