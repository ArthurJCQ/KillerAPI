import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { AVATARS } from '@/constants/avatars';
import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { Avatar } from '@/shared/components/avatar';

import { styles } from './settings.styles';

interface AvatarPickerModalProps {
  visible: boolean;
  selectedAvatar: string;
  onSelect: (avatarId: string) => void;
  onClose: () => void;
}

export function AvatarPickerModal({
  visible,
  selectedAvatar,
  onSelect,
  onClose,
}: AvatarPickerModalProps) {
  const { t } = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>
              {t('pending_room.settings.choose_avatar')}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.modalCloseButton}>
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
                  onPress={() => onSelect(avatar.id)}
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
  );
}
