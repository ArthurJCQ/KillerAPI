import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { trackEvent } from '@/utils/analytics';

export function Footer() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const session = useGetSession();
  const { t } = useTranslation();

  const handleStart = () => {
    trackEvent.track('Onboarding Started');
    router.push('/onboarding/how-to-play');
  };

  return (
    <View style={[styles.actions, { marginBottom: insets.bottom + 10 }]}>
      {session?.data?.name ? (
        <>
          <View style={styles.welcomeCard}>
            <View>
              <Text style={styles.welcomeText}>{t('home.greeting')}</Text>
              <Text style={styles.welcomeName}>{session.data.name}</Text>
            </View>
          </View>
          <Button
            color="primary"
            onPress={() => {
              trackEvent.track('Create Room Button Clicked');
              router.push('/create-room');
            }}
            text={t('room_choice.create_room')}
          />
          <Button
            color="secondary"
            onPress={() => {
              trackEvent.track('Join Room Button Clicked');
              router.push('/join-room');
            }}
            text={t('room_choice.join_room')}
          />
        </>
      ) : (
        <Button color="primary" onPress={handleStart} text={t('home.start')} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 0,
    gap: 10,
  },
  welcomeCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
});
