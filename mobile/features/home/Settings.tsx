import { useTranslation } from '@miskoune/translate';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AVATARS } from '@/constants/avatars';
import { COLORS } from '@/constants/theme';
import CloseIcon from '@/shared/assets/icons/close.svg';
import RulesIcon from '@/shared/assets/icons/rules.svg';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { Input } from '@/shared/components/Input';
import { LanguageSelector } from '@/shared/components/LanguageSelector';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { tokenManager } from '@/shared/utils/tokenManager';
import { trackEvent } from '@/utils/analytics';

export function HomeSettings() {
  const router = useRouter();
  const session = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const { handleError } = useErrorHandler();
  const queryClient = useQueryClient();
  const insets = useSafeAreaInsets();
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

  const handleLeaveRoom = async () => {
    trackEvent.track('Profile Deleted', { from: 'home_settings' });
    // Clear both access token and refresh token
    await tokenManager.clearTokens();
    queryClient.setQueriesData({ queryKey: ['session'] }, null);
    router.replace('/');
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      t('settings.delete_confirm.title'),
      t('settings.delete_confirm.message'),
      [
        {
          text: t('settings.delete_confirm.cancel'),
          style: 'cancel',
        },
        {
          text: t('settings.delete_confirm.confirm'),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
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
            {/* Player Info Section */}
            <Text style={styles.sectionTitle}>{t('settings.your_info')}</Text>
            <View style={styles.playerCard}>
              <View style={styles.playerInfo}>
                <TouchableOpacity
                  onPress={() => setShowAvatarModal(true)}
                  style={styles.avatarContainer}
                >
                  {session.data?.avatar && (
                    <Avatar
                      size={100}
                      avatarId={selectedAvatar || session.data.avatar}
                    />
                  )}
                  <Text style={styles.editAvatarText}>
                    {t('settings.edit_avatar')}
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
                      text={t('settings.update')}
                      onPress={handleUpdateName}
                      isLoading={updatePlayer.isPending}
                      disabled={updatePlayer.isPending}
                    />
                    <Button
                      color="destructive"
                      text={t('settings.delete_profile')}
                      onPress={confirmLeaveRoom}
                      customStyle={styles.leaveButton}
                    />
                  </View>
                </View>
              </View>
            </View>
          </FadeInView>
        </ScrollView>

        <Button
          color="secondary"
          text={t('settings.review_tutorial')}
          onPress={() => {
            trackEvent.track('Tutorial Reopened', { from: 'home_settings' });
            router.push('/onboarding/how-to-play');
          }}
          IconComponent={RulesIcon}
          customStyle={[
            styles.tutorialButtonContainer,
            { marginBottom: insets.bottom + 10 },
          ]}
        />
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
                {t('settings.choose_avatar')}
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
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },

  tutorialButtonContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  leaveButton: {
    backgroundColor: '#FF6B6B',
    borderColor: COLORS.errorColor,
    borderRadius: 12,
    width: '100%',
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
    borderWidth: 3,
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
