import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/useGetRoom';
import { useKickPlayer } from '../hooks/useKickPlayer';
import { useLeaveRoom } from '../hooks/useLeaveRoom';

export function Settings() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const kickPlayer = useKickPlayer();
  const { t } = useTranslation();

  const handleLeaveRoom = () => {
    trackEvent.track('Room Left', { from: 'in_game_settings' });
    leaveRoom.mutate(undefined, { onError: handleError });
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      t('pending_room.settings.leave_confirm_in_game.title'),
      t('pending_room.settings.leave_confirm_in_game.message'),
      [
        {
          text: t('pending_room.settings.leave_confirm_in_game.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.leave_confirm_in_game.confirm'),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleKickPlayer = (playerId: number, playerName: string) => {
    Alert.alert(
      t('pending_room.settings.kick_confirm_in_game.title'),
      t('pending_room.settings.kick_confirm_in_game.message', {
        playerName,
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
            kickPlayer.mutate(playerId, { onError: handleError });
          },
        },
      ],
    );
  };

  // Vérifier si l'utilisateur actuel est l'admin
  const isAdmin = session.data?.currentPlayer?.id === room.data?.admin.id;

  // Filtrer les joueurs (exclure l'admin lui-même)
  const kickablePlayer =
    room.data?.players.filter(
      (player: Player) =>
        player.id !== session.data?.currentPlayer?.id &&
        player.status === 'ALIVE',
    ) || [];

  return (
    <View style={styles.container}>
      <Header
        title={t('in_game.settings.title')}
        showBackButton
        onBackPress={handleGoBack}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={room.isPending}
            onRefresh={room.refetch}
          />
        }
      >
        <FadeInView style={styles.content}>
          <LanguageSelector />
          {/* Room Information */}

          {/* Admin Section - Kick AFK Players */}
          {isAdmin && kickablePlayer.length > 0 && (
            <View style={styles.adminSection}>
              <Text style={styles.sectionTitle}>
                {t('in_game.settings.admin')}
              </Text>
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
                  {kickablePlayer.map((player: Player) => (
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
                        onPress={() => handleKickPlayer(player.id, player.name)}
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
          )}

          <View style={{ gap: 12 }}>
            <Button
              color="secondary"
              text={t('in_game.settings.review_tutorial')}
              onPress={() => {
                trackEvent.track('Tutorial Reopened', {
                  from: 'in_game_settings',
                });
                router.push('/onboarding/how-to-play');
              }}
              isLoading={leaveRoom.isPending}
            />
            <Button
              color="destructive"
              text={t('in_game.settings.leave_game')}
              onPress={confirmLeaveRoom}
              isLoading={leaveRoom.isPending}
            />
          </View>
        </FadeInView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    gap: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 16,
  },

  // Admin Section
  adminSection: {
    marginTop: 10,
  },
  adminCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.buttonPrimaryColor,
  },
  adminHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
  },
  adminDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 16,
    lineHeight: 20,
  },
  playersSection: {
    gap: 10,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    gap: 12,
  },
  playerInfo: {
    flex: 1,
    gap: 4,
  },
  playerName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  playerStatus: {
    fontSize: 12,
    color: COLORS.textSecondaryColor,
  },
  kickButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  kickButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
