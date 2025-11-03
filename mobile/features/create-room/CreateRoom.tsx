import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { trackEvent } from '@/utils/analytics';

import { useCreateRoom } from './hooks/useCreateRoom';

export function CreateRoom() {
  const [isGameMastered, setIsGameMastered] = useState(true);
  const { handleError } = useErrorHandler();
  const insets = useSafeAreaInsets();
  const createRoom = useCreateRoom();

  const handleCreateRoom = () => {
    trackEvent.track('Room Created', {
      gameMode: isGameMastered ? 'game_master' : 'free_for_all',
    });
    createRoom.mutate(
      { isGameMastered },
      {
        onSuccess: ({ id }) => router.push(`/room/${id}/pending`),
        onError: handleError,
      },
    );
  };

  return (
    <View style={[styles.content]}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Header title="Choisir le mode de jeu" showBackButton />

        <View style={styles.view}>
          {/* Mode selector */}
          <View style={styles.modeSection}>
            {/* Game master mode */}
            <TouchableOpacity
              style={[
                styles.modeCard,
                isGameMastered && styles.modeCardSelected,
              ]}
              onPress={() => {
                trackEvent.track('Game Mode Selected', {
                  mode: 'game_master',
                });
                setIsGameMastered(true);
              }}
            >
              <Image
                source={require('./images/game-master.png')}
                style={styles.image}
              />
              <View style={styles.modeCardHeader}>
                <View
                  style={[
                    styles.radioButton,
                    isGameMastered && styles.radioButtonSelected,
                  ]}
                >
                  {isGameMastered && <View style={styles.radioButtonInner} />}
                </View>
                <Text
                  style={[
                    styles.modeCardTitle,
                    isGameMastered && styles.modeCardTitleSelected,
                  ]}
                >
                  Maître de Jeu
                </Text>
              </View>
              <Text
                style={[
                  styles.modeCardDescription,
                  isGameMastered && styles.modeCardDescriptionSelected,
                ]}
              >
                Un seul joueur (le
                <Text style={styles.modeCardTitleSelected}> maître de jeu</Text>
                ) crée toutes les missions pour tous les joueurs. Idéal pour des
                missions coordonnées et thématiques.
              </Text>
              <View style={styles.prosList}>
                <Text style={styles.prosItem}>
                  ✓ Parfait pour les grandes soirées
                </Text>
              </View>
            </TouchableOpacity>

            {/* Free for all mode */}
            <TouchableOpacity
              style={[
                styles.modeCard,
                !isGameMastered && styles.modeCardSelected,
              ]}
              onPress={() => {
                trackEvent.track('Game Mode Selected', {
                  mode: 'free_for_all',
                });
                setIsGameMastered(false);
              }}
            >
              <Image
                source={require('./images/free-for-all.png')}
                style={styles.image}
              />
              <View style={styles.modeCardHeader}>
                <View
                  style={[
                    styles.radioButton,
                    !isGameMastered && styles.radioButtonSelected,
                  ]}
                >
                  {!isGameMastered && <View style={styles.radioButtonInner} />}
                </View>

                <Text
                  style={[
                    styles.modeCardTitle,
                    !isGameMastered && styles.modeCardTitleSelected,
                  ]}
                >
                  Chacun pour Soi
                </Text>
              </View>
              <Text
                style={[
                  styles.modeCardDescription,
                  !isGameMastered && styles.modeCardDescriptionSelected,
                ]}
              >
                Chaque joueur crée ses missions qui seront ensuite distribués
                aléatoirement entre les joueurs. Plus d'autonomie et de
                créativité pour tous les participants.
              </Text>
              <View style={styles.prosList}>
                <Text style={styles.prosItem}>✓ Idéal pour petits groupes</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <View style={[styles.buttonContainer]}>
        <Button
          disabled={createRoom.isPending}
          color="primary"
          onPress={handleCreateRoom}
          text="Créer la partie"
          customStyle={{ marginBottom: insets.bottom + 10 }}
          isLoading={createRoom.isPending}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  view: {
    display: 'flex',
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
  modeSection: {
    gap: 5,
  },
  modeCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.inputBorderColor,
    padding: 16,
    marginBottom: 8,
  },
  modeCardSelected: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor + '20',
  },
  modeCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  prosList: {
    gap: 8,
    marginTop: 12,
  },
  prosItem: {
    fontSize: 14,
    color: COLORS.greenColor,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.inputBorderColor,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: COLORS.greenColor,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.greenColor,
  },
  modeCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
    flex: 1,
  },
  modeCardTitleSelected: {
    color: COLORS.greenColor,
  },
  modeCardDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  modeCardDescriptionSelected: {
    color: COLORS.textPrimaryColor,
  },
});
