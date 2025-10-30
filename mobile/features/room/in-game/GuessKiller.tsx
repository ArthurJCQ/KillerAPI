import { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { COLORS } from '@/shared/constants/theme';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { type Player } from '@/shared/types/player';
import { type Session } from '@/shared/types/session';

import { useGuessKiller } from '../hooks/useGuessKiller';

interface GuessKillerProps {
  session: Session;
  alivePlayers: Player[];
}

export function GuessKiller({ session, alivePlayers }: GuessKillerProps) {
  const insets = useSafeAreaInsets();
  const guessKiller = useGuessKiller();
  const { handleError } = useErrorHandler();
  const [showGuessModal, setShowGuessModal] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const handleShowGuessModal = () => {
    setShowGuessModal(true);
  };

  const handleSelectPlayer = (player: Player) => {
    setSelectedPlayer(player);
  };

  const handleConfirmGuess = () => {
    if (!selectedPlayer) return;

    guessKiller.mutate(
      {
        playerId: session.id,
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
    (player) => player.id !== session.id,
  );

  return (
    <View>
      <Button
        color="secondary"
        onPress={handleShowGuessModal}
        text="Je suspecte quelqu'un !"
        customStyle={[styles.bottomActions, { paddingBottom: insets.bottom }]}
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

            <Text style={styles.modalTitle}>Quel joueur suspectez-vous ?</Text>

            <Text style={styles.modalMessage}>
              Vous avez la possibilité de{' '}
              <Text style={styles.highlightText}>suspecter un joueur</Text> de
              vous avoir comme <Text style={styles.highlightText}>cible</Text>.
            </Text>

            <Text style={styles.modalMessage}>
              Sélectionnez le joueur que vous pensez être votre{' '}
              <Text style={styles.highlightText}>présumé tueur</Text>.
            </Text>

            <Text style={styles.modalMessage}>
              Si vous avez raison, il sera{' '}
              <Text style={styles.highlightText}>éliminé</Text>. Si vous vous
              trompez, c'est vous qui serez{' '}
              <Text style={styles.highlightText}>éliminé</Text>!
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
                    ? 'Envoi en cours...'
                    : 'Confirmer mon choix'}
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
  highlightText: {
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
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
