import { useRouter } from 'expo-router';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { ProgressIndicator } from '@/shared/components/ProgressIndicator';
import { COLORS } from '@/shared/constants/theme';

export function MissionTutorial() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.content}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <Header title="Les missions" showBackButton />
        <ProgressIndicator currentStep={1} totalSteps={5} />

        <View style={styles.view}>
          <Text style={styles.subtitle}>
            Comment fonctionnent les missions ?
          </Text>

          {/* What are missions */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionEmoji}>📝</Text>
            <Text style={styles.sectionTitle}>Qu'est-ce qu'une mission ?</Text>
            <Text style={styles.sectionDescription}>
              Une mission est une action que votre cible doit accomplir sans se
              rendre compte que c'est une mission. C'est à vous de la manipuler
              subtilement !
            </Text>
          </View>

          {/* Examples */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionEmoji}>💡</Text>
            <Text style={styles.sectionTitle}>Exemples de missions</Text>
            <View style={styles.examplesList}>
              <View style={styles.exampleItem}>
                <Text style={styles.exampleBullet}>•</Text>
                <Text style={styles.exampleText}>
                  "Faire faire un high-five à ta cible"
                </Text>
              </View>
              <View style={styles.exampleItem}>
                <Text style={styles.exampleBullet}>•</Text>
                <Text style={styles.exampleText}>
                  "Faire accepter un bonbon à ta cible"
                </Text>
              </View>
              <View style={styles.exampleItem}>
                <Text style={styles.exampleBullet}>•</Text>
                <Text style={styles.exampleText}>
                  "Faire dire le mot 'incroyable' à ta cible"
                </Text>
              </View>
              <View style={styles.exampleItem}>
                <Text style={styles.exampleBullet}>•</Text>
                <Text style={styles.exampleText}>
                  "Faire porter un chapeau à ta cible"
                </Text>
              </View>
            </View>
          </View>

          {/* Good practices */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionEmoji}>✓</Text>
            <Text style={styles.sectionTitle}>Bonnes pratiques</Text>
            <View style={styles.practicesList}>
              <View style={styles.practiceItem}>
                <Text style={styles.practiceIcon}>✓</Text>
                <Text style={styles.practiceText}>
                  Soyez créatif et subtil dans votre manipulation
                </Text>
              </View>
              <View style={styles.practiceItem}>
                <Text style={styles.practiceIcon}>✓</Text>
                <Text style={styles.practiceText}>
                  Choisissez des actions réalisables naturellement
                </Text>
              </View>
              <View style={styles.practiceItem}>
                <Text style={styles.practiceIcon}>✓</Text>
                <Text style={styles.practiceText}>
                  Gardez votre mission secrète
                </Text>
              </View>
            </View>
          </View>

          {/* Bad practices */}
          <View style={[styles.sectionCard, styles.warningCard]}>
            <Text style={styles.sectionEmoji}>⚠️</Text>
            <Text style={styles.sectionTitle}>À éviter</Text>
            <View style={styles.practicesList}>
              <View style={styles.practiceItem}>
                <Text style={styles.warningIcon}>✗</Text>
                <Text style={styles.practiceText}>
                  Missions dangereuses ou embarrassantes
                </Text>
              </View>
              <View style={styles.practiceItem}>
                <Text style={styles.warningIcon}>✗</Text>
                <Text style={styles.practiceText}>
                  Missions impossibles à réaliser
                </Text>
              </View>
              <View style={styles.practiceItem}>
                <Text style={styles.warningIcon}>✗</Text>
                <Text style={styles.practiceText}>
                  Révéler la mission avant que la cible ne l'accomplisse
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoIcon}>🎯</Text>
            <Text style={styles.infoText}>
              Vous devrez créer au moins{' '}
              <Text style={styles.infoTextBold}>3 missions</Text> pour commencer
              une partie en mode "Chacun pour Soi"
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
        <Button
          color="primary"
          onPress={() => router.push('/onboarding/choose-avatar')}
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
  sectionCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  warningCard: {
    borderWidth: 1,
    borderColor: COLORS.errorColor + '40',
  },
  sectionEmoji: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionDescription: {
    fontSize: 15,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 22,
  },
  examplesList: {
    gap: 10,
  },
  exampleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  exampleBullet: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
  },
  exampleText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  practicesList: {
    gap: 12,
  },
  practiceItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  practiceIcon: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '700',
  },
  warningIcon: {
    fontSize: 16,
    color: COLORS.errorColor,
    fontWeight: '700',
  },
  practiceText: {
    flex: 1,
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
  infoTextBold: {
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
});
