import { Text, TouchableOpacity, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Avatar } from '@/shared/components/avatar';
import { Button } from '@/shared/components/button';
import { Input } from '@/shared/components/input';

import { styles } from './settings.styles';

interface PlayerProfileCardProps {
  avatarId?: string;
  playerName: string;
  setPlayerName: (name: string) => void;
  onAvatarPress: () => void;
  onSave: () => void;
  isSaving: boolean;
  onLeave: () => void;
  isLeaving: boolean;
}

export function PlayerProfileCard({
  avatarId,
  playerName,
  setPlayerName,
  onAvatarPress,
  onSave,
  isSaving,
  onLeave,
  isLeaving,
}: PlayerProfileCardProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.playerCard}>
      <View style={styles.playerInfo}>
        <TouchableOpacity
          onPress={onAvatarPress}
          style={styles.avatarContainer}
        >
          {avatarId && <Avatar size={100} avatarId={avatarId} />}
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
              onPress={onSave}
              isLoading={isSaving}
              disabled={isSaving}
            />
            <Button
              color="destructive"
              text={t('pending_room.settings.leave_game')}
              onPress={onLeave}
              isLoading={isLeaving}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
