import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';

import { m } from '@/paraglide/messages';
import { Avatar } from '@/shared/components/avatar';
import { Button } from '@/shared/components/button';
import { Input } from '@/shared/components/input';
import { tokenManager } from '@/shared/utils/token-manager';
import { trackEvent } from '@/utils/analytics';

import { styles } from './avatar-editor.styles';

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
      m.settings_delete_confirm_title(),
      m.settings_delete_confirm_message(),
      [
        {
          text: m.settings_delete_confirm_cancel(),
          style: 'cancel',
        },
        {
          text: m.settings_delete_confirm_confirm(),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>{m.settings_your_info()}</Text>
      <View style={styles.playerCard}>
        <View style={styles.playerInfo}>
          <TouchableOpacity
            onPress={onAvatarPress}
            style={styles.avatarContainer}
          >
            <Avatar size={100} avatarId={avatarId} />
            <Text style={styles.editAvatarText}>
              {m.settings_edit_avatar()}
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
                text={m.settings_update()}
                onPress={onUpdateName}
                isLoading={isUpdating}
                disabled={isUpdating}
                customStyle={styles.fullWidth}
              />
              <Button
                color="destructive"
                text={m.settings_delete_profile()}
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
