import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import RulesIcon from '@/shared/assets/icons/rules.svg';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { COLORS } from '@/shared/constants/theme';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { LoadingState } from '../../shared/components/LoadingState';

export function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const session = useGetSession();

  if (session.isPending) {
    return <LoadingState />;
  }

  const handlePressSettings = () => {
    impactAsync(ImpactFeedbackStyle.Light);
    router.push('/settings');
  };

  const handlePressRules = () => {
    impactAsync(ImpactFeedbackStyle.Light);
    router.push('/onboarding/how-to-play');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={session.isPending}
            onRefresh={session.refetch}
          />
        }
      >
        <FadeInView style={styles.fadeInView}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <View style={styles.topBarPlaceholder} />
          </View>

          {/* Main Content */}
          <View style={styles.mainContent}>
            <View style={styles.header}>
              <Text style={styles.title}>KILLERPARTY</Text>
              <Text style={styles.subtitle}>
                Le jeu d'assassinat mystère 🎯
              </Text>
              <Image
                source={require('./images/home.png')}
                style={styles.image}
              />
            </View>
          </View>
        </FadeInView>
        {/* Info Cards */}
        {session?.data?.name && (
          <>
            <View style={styles.welcomeCard}>
              <View style={styles.welcomeTextContainer}>
                <Text style={styles.welcomeText}>Bonjour,</Text>
                <Text style={styles.welcomeName}>{session.data.name}</Text>
              </View>
            </View>
            <View style={styles.infoCards}>
              <TouchableOpacity
                style={styles.infoCard}
                onPress={handlePressSettings}
              >
                <SettingsIcon
                  height={18}
                  width={18}
                  color={COLORS.buttonSecondaryColor}
                />
                <Text style={styles.infoCardTitle}>Configuration</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.infoCard}
                onPress={handlePressRules}
              >
                <RulesIcon
                  height={20}
                  width={20}
                  color={COLORS.buttonSecondaryColor}
                />
                <Text style={styles.infoCardTitle}>Revoir les règles</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>

      {/* Action Buttons */}
      <View style={[styles.actions, { marginBottom: insets.bottom }]}>
        {session?.data?.name ? (
          <>
            <Button
              color="primary"
              onPress={() => router.push('/create-room')}
              text="Créer une nouvelle partie"
            />
            <Button
              color="secondary"
              onPress={() => router.push('/join-room')}
              text="Rejoindre une partie"
            />
          </>
        ) : (
          <Button
            color="primary"
            onPress={() => router.push('/onboarding/how-to-play')}
            text="Commencer"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flex: 1,
  },
  fadeInView: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  topBarPlaceholder: {
    width: 36,
    height: 36,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginTop: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  welcomeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 16,
    marginHorizontal: 20,
  },

  welcomeTextContainer: {},

  welcomeText: {
    fontSize: 22,
    fontWeight: '400',

    color: COLORS.textSecondaryColor,
  },

  welcomeName: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  infoCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',

    flexDirection: 'row',
    gap: 8,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  infoCardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
  },
  actions: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 15,
  },
});
