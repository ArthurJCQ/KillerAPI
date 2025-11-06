import { useTranslation } from '@miskoune/translate';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';

import { COLORS } from '@/constants/theme';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { trackEvent } from '@/utils/analytics';

import { AvatarEditor } from './AvatarEditor';
import { AvatarSelectionModal } from './AvatarSelectionModal';
import { TutorialButton } from './TutorialButton';

export function HomeSettings() {
  const router = useRouter();
  const session = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const { handleError } = useErrorHandler();
  const { t } = useTranslation();
  const [playerName, setPlayerName] = useState(session.data?.name || '');
  const [selectedAvatar, setSelectedAvatar] = useState(
    session.data?.avatar || '',
  );
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  const handleUpdateName = () => {
    if (playerName.trim() && playerName !== session.data?.name) {
      trackEvent.track('Player Name Updated', { from: 'home_settings' });
      updatePlayer.mutate(
        { id: session.data?.id, name: playerName.trim() },
        { onError: handleError },
      );
    }
  };

  const handleUpdateAvatar = (avatarId: string) => {
    if (avatarId !== session.data?.avatar) {
      trackEvent.track('Player Avatar Updated', {
        from: 'home_settings',
        avatar: avatarId,
      });
      setSelectedAvatar(avatarId);
      updatePlayer.mutate(
        { id: session.data?.id, avatar: avatarId },
        { onError: handleError },
      );
    }
  };

  return (
    <>
      <View style={styles.container}>
        <Header
          title={t('settings.title')}
          showBackButton
          onBackPress={() => router.back()}
        />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          <FadeInView style={styles.content}>
            <LanguageSelector />

            {session.data?.name && (
              <AvatarEditor
                avatarId={selectedAvatar || session.data?.avatar || ''}
                playerName={playerName}
                onPlayerNameChange={setPlayerName}
                onAvatarPress={() => setShowAvatarModal(true)}
                onUpdateName={handleUpdateName}
                isUpdating={updatePlayer.isPending}
              />
            )}
          </FadeInView>
        </ScrollView>
        {session.data?.name && <TutorialButton />}
      </View>

      <AvatarSelectionModal
        visible={showAvatarModal}
        selectedAvatar={selectedAvatar}
        onClose={() => setShowAvatarModal(false)}
        onSelectAvatar={handleUpdateAvatar}
      />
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
});
