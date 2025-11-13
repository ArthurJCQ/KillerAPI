import { useRouter } from 'expo-router';

import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { Button } from '@/shared/components/Button';
import { trackEvent } from '@/utils/analytics';

export function SettingsButton() {
  const router = useRouter();

  const handlePress = () => {
    trackEvent.track('Settings Button Clicked', { from: 'home' });
    router.push('/settings');
  };

  return (
    <Button
      testID="settings-home-button"
      color="secondary"
      onPress={handlePress}
      IconComponent={SettingsIcon}
      size="small"
      customStyle={{
        marginHorizontal: 20,
        marginTop: 20,
        alignSelf: 'flex-end',
      }}
    />
  );
}
