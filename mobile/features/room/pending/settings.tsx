import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { FadeInView } from '@/shared/components/fade-in-view';
import { Header } from '@/shared/components/header';
import { LanguageSelector } from '@/shared/components/language-selector';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { useUpdatePlayer } from '@/shared/hooks/use-update-player';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGetRoom } from '../hooks/use-get-room';
import { useLeaveRoom } from '../hooks/use-leave-room';

import { AvatarPickerModal } from './avatar-picker-modal';
import { KickPlayersSection } from './kick-players-section';
import { PlayerProfileCard } from './player-profile-card';
import { styles } from './settings.styles';

export function PendingRoomSettings() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const updatePlayer = useUpdatePlayer();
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

  const isAdmin = session.data?.currentPlayer?.id === room.data?.admin.id;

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
            <PlayerProfileCard
              avatarId={
                session.data?.currentPlayer?.avatar &&
                (selectedAvatar || session.data.currentPlayer.avatar)
              }
              playerName={playerName}
              setPlayerName={setPlayerName}
              onAvatarPress={() => setShowAvatarModal(true)}
              onSave={handleUpdateName}
              isSaving={updatePlayer.isPending}
              onLeave={confirmLeaveRoom}
              isLeaving={leaveRoom.isPending}
            />

            {isAdmin && kickablePlayer.length > 0 && (
              <KickPlayersSection players={kickablePlayer} />
            )}
          </FadeInView>
        </ScrollView>
      </View>

      <AvatarPickerModal
        visible={showAvatarModal}
        selectedAvatar={selectedAvatar}
        onSelect={handleUpdateAvatar}
        onClose={() => setShowAvatarModal(false)}
      />
    </>
  );
}
