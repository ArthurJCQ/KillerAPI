import { useTranslation } from '@miskoune/translate';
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

import { COLORS } from '@/constants/theme';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { trackEvent } from '@/utils/analytics';

import { LoadingState } from '../../shared/components/LoadingState';

export function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const session = useGetSession();
  const { t } = useTranslation();

  if (session.isPending) {
    return <LoadingState />;
  }

  const handleStart = () => {
    trackEvent.track('Onboarding Started');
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
              <Text style={styles.title}>{t('home.title')}</Text>
              <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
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
                <Text style={styles.welcomeText}>{t('home.greeting')}</Text>
                <Text style={styles.welcomeName}>{session.data.name}</Text>
              </View>

              <Button
                color="secondary"
                onPress={() => {
                  trackEvent.track('Settings Button Clicked', {
                    from: 'home',
                  });
                  router.push('/settings');
                }}
                text={t('home.settings')}
                IconComponent={SettingsIcon}
                size="small"
                customStyle={{ width: 'auto' }}
              />
            </View>
          </>
        )}

        {/* Action Buttons */}
        <View style={[styles.actions, { marginBottom: insets.bottom + 10 }]}>
          {session?.data?.name ? (
            <>
              <Button
                color="primary"
                onPress={() => {
                  trackEvent.track('Start Game Button Clicked');
                  router.push('/room-choice');
                }}
                text={t('home.start_game')}
              />
            </>
          ) : (
            <Button
              color="primary"
              onPress={handleStart}
              text={t('home.start')}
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
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    marginTop: 8,
    marginBottom: 20,
  },
  welcomeCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 16,
    marginHorizontal: 20,
    textAlign: 'center',
  },

  welcomeText: {
    fontSize: 22,
    fontWeight: '400',
    color: COLORS.textSecondaryColor,
    marginLeft: 2,
  },

  welcomeName: {
    fontSize: 38,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  actions: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 0,
    gap: 15,
  },
});
