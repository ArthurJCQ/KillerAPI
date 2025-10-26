import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/components/Button';
import { COLORS } from '@/shared/constants/theme';
import { useGetSession } from '@/shared/hooks/useGetSession';

export function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const session = useGetSession();
  const isLoggedIn = !!session?.data?.name;

  return (
    <View style={styles.content}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.view}>
          <View style={styles.heroContainer}>
            <LottieView
              source={require('@/features/home/lotties/home.json')}
              autoPlay
              loop
              style={styles.lottie}
            />
            <Text style={styles.title}>Bienvenue sur Killer Party!</Text>
            <Text style={styles.description}>
              Le jeu d'assassinat mystère où stratégie et discrétion sont vos
              meilleurs alliés. Êtes-vous prêt à devenir le dernier survivant ?
            </Text>
          </View>

          <View style={styles.featuresContainer}>
            <View style={styles.featureCard}>
              <Text style={styles.featureEmoji}>🎯</Text>
              <Text style={styles.featureTitle}>Missions secrètes</Text>
              <Text style={styles.featureDescription}>
                Accomplissez des défis pour éliminer vos cibles
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Text style={styles.featureEmoji}>🕵️</Text>
              <Text style={styles.featureTitle}>Soyez discret</Text>
              <Text style={styles.featureDescription}>
                Personne ne doit vous voir accomplir votre mission
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Text style={styles.featureEmoji}>👑</Text>
              <Text style={styles.featureTitle}>Dernier survivant</Text>
              <Text style={styles.featureDescription}>
                Le dernier joueur en vie remporte la partie
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
        <Button
          color="primary"
          onPress={() => router.push('/onboarding/how-to-play')}
          text={isLoggedIn ? 'Suivant' : 'Commencer'}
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
  heroContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  lottie: {
    width: 250,
    height: 250,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  featuresContainer: {
    gap: 12,
  },
  featureCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  featureEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 6,
  },
  featureDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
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
