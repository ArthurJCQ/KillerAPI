import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { m } from '@/paraglide/messages';
import RulesIcon from '@/shared/assets/icons/rules.svg';
import { Button } from '@/shared/components/button';
import { trackEvent } from '@/utils/analytics';

export function TutorialButton() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const buttonStyle = [
    styles.tutorialButtonContainer,
    { marginBottom: insets.bottom + 10, width: '100%' },
  ];

  return (
    <Button
      color="secondary"
      text={m.settings_review_tutorial()}
      onPress={() => {
        trackEvent.track('Tutorial Reopened', { from: 'home_settings' });
        router.push('/onboarding/how-to-play');
      }}
      IconComponent={RulesIcon}
      customStyle={buttonStyle}
    />
  );
}

const styles = StyleSheet.create({
  tutorialButtonContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
});
