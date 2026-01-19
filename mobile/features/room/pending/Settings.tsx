import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  TouchableOpacity,
} from 'react-native';

import { AVATARS } from '@/constants/avatars';
import { COLORS } from '@/constants/theme';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { Input } from '@/shared/components/Input';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/useGetRoom';
import { useKickPlayer } from '../hooks/useKickPlayer';
import { useLeaveRoom } from '../hooks/useLeaveRoom';

export function PendingRoomSettings() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const updatePlayer = useUpdatePlayer();
  const kickPlayer = useKickPlayer();
  const { t } = useTranslation();

  const [playerName, setPlayerName] = useState(
    session.data?.currentPlayer?.name || '',
  );
  const [selectedAvatar, setSelectedAvatar] = useState(
    session.data?.currentPlayer?.avatar || '',
  );
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const playerId = session.data?.currentPlayer?.id;

  const handleUpdateName = () => {
    if (playerName.trim() && playerName !== session.data?.currentPlayer?.name) {
      trackEvent.track('Player Name Updated', {
        from: 'pending_room_settings',
      });
      updatePlayer.mutate(
        { id: playerId, name: playerName.trim() },
        { onError: handleError },
      );
    }
  };

  const handleUpdateAvatar = (avatarId: string) => {
    if (avatarId !== session.data?.currentPlayer?.avatar) {
      trackEvent.track('Player Avatar Updated', {
        from: 'pending_room_settings',
        avatar: avatarId,
      });
      setSelectedAvatar(avatarId);
      updatePlayer.mutate(
        { id: playerId, avatar: avatarId },
        { onError: handleError },
      );
    }
  };

  const handleLeaveRoom = () => {
    trackEvent.track('Room Left', { from: 'pending_room_settings' });
    leaveRoom.mutate(undefined, { onError: handleError });
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      t('pending_room.settings.leave_confirm.title'),
      t('pending_room.settings.leave_confirm.message'),
      [
        {
          text: t('pending_room.settings.leave_confirm.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.leave_confirm.confirm'),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
  };

  const handleClose = () => {
    setPlayerName(session.data?.currentPlayer?.name || '');
    router.back();
  };

  const handleKickPlayer = (playerId: number, playerNameToKick: string) => {
    Alert.alert(
      t('pending_room.settings.kick_confirm.title'),
      t('pending_room.settings.kick_confirm.message', {
        playerName: playerNameToKick,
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
    room.data?.players.filter((player: Player) => player.id !== playerId) || [];

  return (
    <>
      <View style={styles.container}>
        <Header
          title={t('pending_room.settings.title')}
          showBackButton
          onBackPress={handleClose}
        />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          <FadeInView style={styles.content}>
            <LanguageSelector />
            <Text style={styles.sectionTitle}>
              {t('pending_room.settings.your_info')}
            </Text>
            <View style={styles.playerCard}>
              <View style={styles.playerInfo}>
                <TouchableOpacity
                  onPress={() => setShowAvatarModal(true)}
                  style={styles.avatarContainer}
                >
                  {session.data?.currentPlayer?.avatar && (
                    <Avatar
                      size={100}
                      avatarId={
                        selectedAvatar || session.data.currentPlayer?.avatar
                      }
                    />
                  )}
                  <Text style={styles.editAvatarText}>
                    {t('pending_room.settings.edit_avatar')}
                  </Text>
                </TouchableOpacity>

                <View style={styles.nameEditContainer}>
                  <Input
                    value={playerName}
                    setValue={setPlayerName}
                    label=""
                    autoFocus={false}
                  />
                  <View style={styles.nameEditButtons}>
                    <Button
                      color="primary"
                      text={t('pending_room.settings.save')}
                      onPress={handleUpdateName}
                      isLoading={updatePlayer.isPending}
                      disabled={updatePlayer.isPending}
                    />
                    <Button
                      color="destructive"
                      text={t('pending_room.settings.leave_game')}
                      onPress={confirmLeaveRoom}
                      isLoading={leaveRoom.isPending}
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Admin Section - Kick Players */}
            {isAdmin && kickablePlayer.length > 0 && (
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
                    {kickablePlayer.map((player: Player) => (
                      <View key={player.id} style={styles.playerKickCard}>
                        <Avatar avatarId={player.avatar} size={50} />
                        <View style={styles.playerInfoToKick}>
                          <Text style={styles.playerNameToKick}>
                            {player.name}
                          </Text>
                          <Text style={styles.playerStatus}>
                            {player.hasAtLeastOneMission
                              ? t('pending_room.settings.mission_added')
                              : t('pending_room.settings.no_mission')}
                          </Text>
                        </View>
                        <TouchableOpacity
                          style={styles.kickButton}
                          onPress={() =>
                            handleKickPlayer(player.id, player.name)
                          }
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
            )}
          </FadeInView>
        </ScrollView>
      </View>

      {/* Avatar Selection Modal */}
      <Modal
        visible={showAvatarModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAvatarModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {t('pending_room.settings.choose_avatar')}
              </Text>
              <TouchableOpacity
                onPress={() => setShowAvatarModal(false)}
                style={styles.modalCloseButton}
              >
                <CloseIcon
                  width={24}
                  height={24}
                  color={COLORS.textPrimaryColor}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              contentContainerStyle={styles.avatarGrid}
              showsVerticalScrollIndicator={false}
            >
              {AVATARS.map((avatar) => (
                <View
                  key={avatar.id}
                  style={[
                    styles.avatarOption,
                    selectedAvatar === avatar.id && styles.selectedAvatarOption,
                  ]}
                >
                  <Avatar
                    size={80}
                    avatarId={avatar.id}
                    onPress={() => handleUpdateAvatar(avatar.id)}
                  />
                  {selectedAvatar === avatar.id && (
                    <View style={styles.selectedIndicator}>
                      <Text style={styles.checkmark}>✓</Text>
                    </View>
                  )}
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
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
    paddingTop: 20,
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
  },

  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  playerInfo: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
  editAvatarText: {
    fontSize: 20,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '600',
  },
  nameEditContainer: {
    width: '100%',
    marginBottom: 16,
  },
  nameEditButtons: {
    flexDirection: 'column',
    marginTop: 12,
    gap: 8,
  },

  playerStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
  },

  // Admin Section
  adminSection: {
    marginTop: 10,
  },
  adminCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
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
  playerKickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    gap: 12,
  },
  playerInfoToKick: {
    flex: 1,
    gap: 4,
  },
  playerNameToKick: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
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

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  modalCloseButton: {
    padding: 8,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  avatarOption: {
    width: '30%',
    aspectRatio: 1,
    margin: 5,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackgroundColor,
    position: 'relative',
  },
  selectedAvatarOption: {
    borderWidth: 1,
    borderColor: COLORS.buttonPrimaryColor,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: COLORS.buttonPrimaryColor,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
