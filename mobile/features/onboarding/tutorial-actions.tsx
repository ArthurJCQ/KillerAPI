import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { m } from '@/paraglide/messages';
import { Button } from '@/shared/components/button';

import { styles } from './how-to-play.styles';

interface TutorialActionsProps {
  isLastStep: boolean;
  isLoggedIn: boolean;
  onNext: () => void;
  onSkip: () => void;
}

export function TutorialActions({
  isLastStep,
  isLoggedIn,
  onNext,
  onSkip,
}: TutorialActionsProps) {
  const insets = useSafeAreaInsets();
  const getNextButtonText = () => {
    if (!isLastStep) {
      return m.onboarding_how_to_play_next();
    }

    if (isLoggedIn) {
      return m.onboarding_how_to_play_done();
    }

    return m.onboarding_how_to_play_lets_go();
  };

  return (
    <View
      style={[styles.buttonContainer, { marginBottom: insets.bottom + 10 }]}
    >
      <Button color="primary" onPress={onNext} text={getNextButtonText()} />
      {!isLoggedIn && (
        <Button
          color="secondary"
          onPress={onSkip}
          text={m.onboarding_how_to_play_skip()}
        />
      )}
    </View>
  );
}
