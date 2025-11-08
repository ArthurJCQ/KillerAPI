import { useTranslation } from '@miskoune/translate';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGuessKiller } from '../hooks/useGuessKiller';

interface GuessKillerProps {
  alivePlayers: Player[];
}

export function GuessKiller({ alivePlayers }: GuessKillerProps) {
  const session = useGetSession();
  const guessKiller = useGuessKiller();
  const { handleError } = useErrorHandler();
  const [showGuessModal, setShowGuessModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const { t } = useTranslation();

  const handleShowGuessModal = () => {
    setShowGuessModal(true);
  };

  const handleSelectPlayer = (player: Player) => {
    setSelectedPlayer(player);
  };

  const handleConfirmGuess = () => {
    if (!selectedPlayer) return;

    trackEvent.track('Killer Guessed', {
      guessedPlayerName: selectedPlayer.name,
    });
    guessKiller.mutate(
      {
        playerId: session.data?.id,
        guessedPlayerId: selectedPlayer.id,
      },
      {
        onError: handleError,
        onSuccess: () => {
          setShowGuessModal(false);
          setSelectedPlayer(null);
        },
      },
    );
  };

  const handleCancelGuess = () => {
    setShowGuessModal(false);
    setSelectedPlayer(null);
  };

  // Filter out the current player from the list
  const availablePlayers = alivePlayers.filter(
    (player) => player.id !== session.data?.id,
  );

  return (
    <View>
      <Button
        color="secondary"
        onPress={handleShowGuessModal}
        text={t('in_game.guess_killer.button')}
        customStyle={[styles.bottomActions]}
      />

      {/* Guess Modal */}
      <Modal
        visible={showGuessModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelGuess}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleCancelGuess}
        >
          <TouchableOpacity
            style={styles.modalContent}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCancelGuess}
            >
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
            <FlatList
              data={availablePlayers}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.playerItem,
                    selectedPlayer?.id === item.id && styles.selectedPlayerItem,
                  ]}
                  onPress={() => handleSelectPlayer(item)}
                >
                  <Avatar avatarId={item.avatar} size={50} />
                  <Text style={styles.playerName}>{item.name}</Text>
                  {selectedPlayer?.id === item.id && (
                    <View style={styles.checkmark}>
                      <Text style={styles.checkmarkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
              style={styles.playersList}
              contentContainerStyle={styles.playersListContent}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  styles.confirmButton,
                  (!selectedPlayer || guessKiller.isPending) &&
                    styles.disabledButton,
                ]}
                onPress={handleConfirmGuess}
                disabled={!selectedPlayer || guessKiller.isPending}
              >
                <Text style={styles.confirmButtonText}>
                  {guessKiller.isPending
                    ? t('in_game.guess_killer.sending')
                    : t('in_game.guess_killer.confirm')}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomActions: {
    paddingHorizontal: 20,
  },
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
  playersList: {
    maxHeight: 300,
    marginBottom: 20,
  },
  playersListContent: {
    gap: 8,
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlayerItem: {
    borderColor: COLORS.greenColor,
  },
  playerName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.greenColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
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
