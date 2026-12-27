import { Image } from 'expo-image';
import { View } from 'react-native';

import { TutorialCard } from '@/shared/components/tutorial-card';

import { styles } from './how-to-play.styles';
import { type TutorialStep } from './tutorial-steps';

interface TutorialSlideProps {
  step: TutorialStep;
}

export function TutorialSlide({ step }: TutorialSlideProps) {
  return (
    <View style={styles.slideContainer}>
      <View style={styles.emojiContainer}>
        <Image source={step.image} style={styles.image} />
      </View>
      <TutorialCard
        title={step.title()}
        description={step.description()}
        cardStyle={styles.card}
      />
    </View>
  );
}
