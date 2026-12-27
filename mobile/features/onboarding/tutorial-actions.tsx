import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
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
  const { t } = useTranslation();

  const getNextButtonText = () => {
    if (!isLastStep) {
      return t('onboarding.how_to_play.next');
    }

    if (isLoggedIn) {
      return t('onboarding.how_to_play.done');
    }

    return t('onboarding.how_to_play.lets_go');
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
          text={t('onboarding.how_to_play.skip')}
        />
      )}
    </View>
  );
}
