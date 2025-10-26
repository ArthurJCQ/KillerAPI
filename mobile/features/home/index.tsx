import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { Avatar } from '@/shared/components/Avatar';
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
              <Text style={styles.title}>KILLER PARTY</Text>
              <Text style={styles.subtitle}>
                Le jeu d'assassinat mystère 🎯
              </Text>

              <LottieView
                source={require('./lotties/home.json')}
                autoPlay
                style={styles.image}
                loop
              />
            </View>

            {/* User Welcome Section for logged in users */}
            {session?.data?.name && (
              <View style={styles.welcomeCard}>
                <Avatar
                  avatarId={session.data.avatar}
                  size={60}
                  style={styles.avatar}
                />
                <View style={styles.welcomeTextContainer}>
                  <Text style={styles.welcomeText}>Bonjour,</Text>
                  <Text style={styles.welcomeName}>{session.data.name}</Text>
                </View>
                {session?.data?.name && (
                  <Pressable
                    onPress={() => router.push('/settings')}
                    style={({ pressed }) => [
                      styles.icon,
                      styles.iconContainer,
                      pressed && styles.iconPressedContainer,
                    ]}
                  >
                    <SettingsIcon
                      height={20}
                      width={20}
                      color={COLORS.arrowColor}
                    />
                  </Pressable>
                )}
              </View>
            )}

            {/* Quick Stats or Info Cards */}
            {session?.data?.name && (
              <View style={styles.infoCards}>
                <TouchableOpacity
                  style={styles.infoCard}
                  onPress={() => router.push('/onboarding/how-to-play')}
                >
                  <Text style={styles.infoCardTitle}>Revoir le tutoriel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.infoCard}
                  onPress={() => router.push('/rules')}
                >
                  <Text style={styles.infoCardTitle}>Règles du jeu</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </FadeInView>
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
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginTop: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  avatar: {
    marginRight: 16,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 2,
  },
  welcomeName: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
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
  icon: {
    borderRadius: 10,
  },
  iconContainer: {
    padding: 8,
  },
  iconPressedContainer: {
    backgroundColor: COLORS.arrowButtonPressedColor,
  },
});
