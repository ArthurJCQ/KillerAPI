import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { m } from '@/paraglide/messages';
import { type Player } from '@/shared/types/player';

import { styles } from './guess-killer-modal.styles';
import { PlayerList } from './player-list';

interface GuessKillerModalProps {
  visible: boolean;
  availablePlayers: Player[];
  selectedPlayer: Player | null;
  isPending: boolean;
  onSelectPlayer: (player: Player) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function GuessKillerModal({
  visible,
  availablePlayers,
  selectedPlayer,
  isPending,
  onSelectPlayer,
  onConfirm,
  onCancel,
}: GuessKillerModalProps) {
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
            {m.in_game_guess_killer_title()}
          </Text>

          <Text style={styles.modalMessage}>
            {m.in_game_guess_killer_info()}
          </Text>

          <Text style={styles.modalMessage}>
            {m.in_game_guess_killer_warning()}
          </Text>

          <PlayerList
            availablePlayers={availablePlayers}
            selectedPlayer={selectedPlayer}
            onSelectPlayer={onSelectPlayer}
          />

          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[
                styles.modalButton,
                styles.confirmButton,
                (!selectedPlayer || isPending) && styles.disabledButton,
              ]}
              onPress={onConfirm}
              disabled={!selectedPlayer || isPending}
            >
              <Text style={styles.confirmButtonText}>
                {isPending
                  ? m.in_game_guess_killer_sending()
                  : m.in_game_guess_killer_confirm()}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
