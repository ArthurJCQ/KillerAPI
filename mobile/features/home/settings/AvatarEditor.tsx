import { useTranslation } from '@miskoune/translate';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import { tokenManager } from '@/shared/utils/tokenManager';
import { trackEvent } from '@/utils/analytics';

interface AvatarEditorProps {
  avatarId: string;
  playerName: string;
  onPlayerNameChange: (name: string) => void;
  onAvatarPress: () => void;
  onUpdateName: () => void;
  isUpdating: boolean;
}

export function AvatarEditor({
  avatarId,
  playerName,
  onPlayerNameChange,
  onAvatarPress,
  onUpdateName,
  isUpdating,
}: AvatarEditorProps) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const router = useRouter();

  const handleLeaveRoom = async () => {
    trackEvent.track('Profile Deleted', { from: 'home_settings' });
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
    <View>
      <Text style={styles.sectionTitle}>{t('settings.your_info')}</Text>
      <View style={styles.playerCard}>
        <View style={styles.playerInfo}>
          <TouchableOpacity
            onPress={onAvatarPress}
            style={styles.avatarContainer}
          >
            <Avatar size={100} avatarId={avatarId} />
            <Text style={styles.editAvatarText}>
              {t('settings.edit_avatar')}
            </Text>
          </TouchableOpacity>

          <View style={styles.nameEditContainer}>
            <Input
              value={playerName}
              setValue={onPlayerNameChange}
              label=""
              autoFocus={false}
            />
            <View style={styles.nameEditButtons}>
              <Button
                color="primary"
                text={t('settings.update')}
                onPress={onUpdateName}
                isLoading={isUpdating}
                disabled={isUpdating}
                customStyle={{ width: '100%' }}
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
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 16,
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
  leaveButton: {
    backgroundColor: '#FF6B6B',
    borderColor: COLORS.errorColor,
    borderRadius: 12,
    width: '100%',
  },
});
