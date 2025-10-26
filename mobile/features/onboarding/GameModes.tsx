import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { ProgressIndicator } from '@/shared/components/ProgressIndicator';
import { COLORS } from '@/shared/constants/theme';

export function GameModes() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.content}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Header title="Modes de jeu" showBackButton />
        <ProgressIndicator currentStep={0} totalSteps={5} />

        <View style={styles.view}>
          <Text style={styles.subtitle}>
            Deux façons de jouer à Killer Party
          </Text>

          {/* Game master mode */}
          <View style={styles.modeCard}>
            <Image
              source={require('@/features/create-room/images/game-master.png')}
              style={styles.image}
              contentFit="contain"
            />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Mode Maître de Jeu</Text>
            </View>
            <Text style={styles.modeTitle}>Le contrôle total</Text>
            <Text style={styles.modeDescription}>
              Un seul joueur (le maître de jeu) crée toutes les missions pour
              tous les joueurs. Idéal pour des missions coordonnées et
              thématiques.
            </Text>
            <View style={styles.prosList}>
              <Text style={styles.prosItem}>✓ Missions cohérentes</Text>
              <Text style={styles.prosItem}>✓ Créativité centralisée</Text>
              <Text style={styles.prosItem}>
                ✓ Parfait pour les grandes soirées
              </Text>
            </View>
          </View>

          {/* Free for all mode */}
          <View style={styles.modeCard}>
            <Image
              source={require('@/features/create-room/images/free-for-all.png')}
              style={styles.image}
              contentFit="contain"
            />
            <View style={[styles.badge, styles.badgeSecondary]}>
              <Text style={styles.badgeText}>Mode Chacun pour Soi</Text>
            </View>
            <Text style={styles.modeTitle}>Liberté totale</Text>
            <Text style={styles.modeDescription}>
              Chaque joueur crée ses propres missions. Plus d'autonomie et de
              créativité pour tous les participants.
            </Text>
            <View style={styles.prosList}>
              <Text style={styles.prosItem}>✓ Tout le monde participe</Text>
              <Text style={styles.prosItem}>✓ Plus de variété</Text>
              <Text style={styles.prosItem}>✓ Idéal pour petits groupes</Text>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              Vous choisirez le mode de jeu lors de la création d'une partie
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
        <Button
          color="primary"
          onPress={() => router.push('/onboarding/mission-tutorial')}
          text="Suivant"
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
  scrollViewContent: {
    flexGrow: 1,
  },
  view: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 26,
  },
  modeCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.inputBorderColor,
  },
  image: {
    height: 150,
    width: 150,
    alignSelf: 'center',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: COLORS.buttonPrimaryColor,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 12,
  },
  badgeSecondary: {
    backgroundColor: COLORS.buttonSecondaryColor,
  },
  badgeText: {
    color: COLORS.buttonPrimaryTextColor,
    fontSize: 12,
    fontWeight: '600',
  },
  modeTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 8,
  },
  modeDescription: {
    fontSize: 15,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  prosList: {
    gap: 8,
  },
  prosItem: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  infoIcon: {
    fontSize: 24,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
});
