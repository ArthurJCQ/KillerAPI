import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';

import { styles } from './mission-view.styles';

interface SwitchMissionModalProps {
  visible: boolean;
  missionContent: string;
  isLoading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function SwitchMissionModal({
  visible,
  missionContent,
  isLoading,
  onCancel,
  onConfirm,
}: SwitchMissionModalProps) {
  const { t } = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onCancel}
      >
        <TouchableOpacity
          style={styles.modalContent}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <TouchableOpacity style={styles.closeButton} onPress={onCancel}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>

          <Text style={styles.modalTitle}>
            {t('in_game.mission_view.switch_mission.title')}
          </Text>

          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                {t('in_game.mission_view.switch_mission.info')}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                {t('in_game.mission_view.switch_mission.penalty')}
              </Text>
            </View>
          </View>

          <View style={styles.current_missionContainer}>
            <Text style={styles.current_missionLabel}>
              {t('in_game.mission_view.switch_mission.current_mission')}
            </Text>
            <Text style={styles.current_missionText}>{missionContent}</Text>
          </View>

          <Text style={styles.modalMessage}>
            {t('in_game.mission_view.switch_mission.confirm')}
          </Text>
          <Button
            text={t('in_game.mission_view.switch_mission.button')}
            onPress={onConfirm}
            color="secondary"
            isLoading={isLoading}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
