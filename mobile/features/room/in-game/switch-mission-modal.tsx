import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { m } from '@/paraglide/messages';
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
            {m.in_game_mission_view_switch_mission_title()}
          </Text>

          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                {m.in_game_mission_view_switch_mission_info()}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoText}>
                {m.in_game_mission_view_switch_mission_penalty()}
              </Text>
            </View>
          </View>

          <View style={styles.current_missionContainer}>
            <Text style={styles.current_missionLabel}>
              {m.in_game_mission_view_switch_mission_current_mission()}
            </Text>
            <Text style={styles.current_missionText}>{missionContent}</Text>
          </View>

          <Text style={styles.modalMessage}>
            {m.in_game_mission_view_switch_mission_confirm()}
          </Text>
          <Button
            text={m.in_game_mission_view_switch_mission_button()}
            onPress={onConfirm}
            color="secondary"
            isLoading={isLoading}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
