import { useTranslation } from '@miskoune/translate';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { type Player } from '@/shared/types/player';

import { PlayerList } from './PlayerList';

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
          {/* Close Button */}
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

          {/* Players List */}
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

const styles = StyleSheet.create({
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
    maxWidth: 400,
    maxHeight: '80%',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.inputBorderColor,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
    paddingRight: 40, // Account for close button
  },
  modalMessage: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    marginBottom: 20,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: COLORS.errorColor,
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
    opacity: 0.6,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
