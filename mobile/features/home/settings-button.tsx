import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { Button } from '@/shared/components/button';
import { trackEvent } from '@/utils/analytics';

export function SettingsButton() {
  const router = useRouter();

  const handlePress = () => {
    trackEvent.track('Settings Button Clicked', { from: 'home' });
    router.push('/settings');
  };

  return (
    <Button
      testID="home-settings-icon"
      color="secondary"
      onPress={handlePress}
      IconComponent={SettingsIcon}
      size="small"
      customStyle={styles.button}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 20,
    marginTop: 20,
    alignSelf: 'flex-end',
  },
});
