import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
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
                Le jeu d'assassinat entre amis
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
              <View>
                <Text style={styles.welcomeText}>Bonjour,</Text>
                <Text style={styles.welcomeName}>{session.data.name}</Text>
              </View>
            </View>
            <View style={styles.infoCards}>
              <Button
                color="secondary"
                size="small"
                onPress={() => router.push('/settings')}
                text="Paramètres"
                IconComponent={SettingsIcon}
                customStyle={styles.infoButton}
              />
              <Button
                color="secondary"
                size="small"
                onPress={() => router.push('/onboarding/how-to-play')}
                text="Tutoriel"
                IconComponent={RulesIcon}
                customStyle={styles.infoButton}
              />
            </View>
          </>
        )}

        {/* Action Buttons */}
        <View style={[styles.actions, { marginBottom: insets.bottom }]}>
          {session?.data?.name ? (
            <>
              <Button
                color="primary"
                onPress={() => router.push('/room-choice')}
                text="Commencer une partie"
              />
            </>
          ) : (
            <Button
              color="primary"
              onPress={() => router.push('/onboarding/how-to-play')}
              text="Commencer à jouer"
            />
          )}
        </View>
      </ScrollView>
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

  welcomeText: {
    fontSize: 22,
    fontWeight: '400',
    color: COLORS.textSecondaryColor,
    marginBottom: -10,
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
    paddingTop: 16,
  },
  infoButton: {
    flex: 1,
  },

  actions: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 0,
    gap: 15,
  },
});
