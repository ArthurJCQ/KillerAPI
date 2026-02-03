import { useTranslation } from '@miskoune/translate';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/shared/components/Button';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { type Player } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useGuessKiller } from '../../hooks/useGuessKiller';

import { GuessKillerModal } from './GuessKillerModal';

interface GuessKillerProps {
  alivePlayers: Player[];
  roomId: string;
}

export function GuessKiller({ alivePlayers, roomId }: GuessKillerProps) {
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
        playerId: session.data?.currentPlayer?.id,
        guessedPlayerId: selectedPlayer.id,
        roomId,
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
    (player) => player.id !== session.data?.currentPlayer?.id,
  );

  return (
    <View>
      <Button
        color="secondary"
        onPress={handleShowGuessModal}
        text={t('in_game.guess_killer.button')}
        customStyle={[styles.bottomActions]}
      />

      <GuessKillerModal
        visible={showGuessModal}
        availablePlayers={availablePlayers}
        selectedPlayer={selectedPlayer}
        isPending={guessKiller.isPending}
        onSelectPlayer={handleSelectPlayer}
        onConfirm={handleConfirmGuess}
        onCancel={handleCancelGuess}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bottomActions: {
    paddingHorizontal: 20,
  },
});
