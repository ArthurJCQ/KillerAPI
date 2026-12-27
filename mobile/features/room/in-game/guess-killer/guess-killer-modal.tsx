import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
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
            {t('in_game.guess_killer.title')}
          </Text>

          <Text style={styles.modalMessage}>
            {t('in_game.guess_killer.info')}
          </Text>

          <Text style={styles.modalMessage}>
            {t('in_game.guess_killer.warning')}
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
                  ? t('in_game.guess_killer.sending')
                  : t('in_game.guess_killer.confirm')}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}
