import { Pressable, View } from 'react-native';

import { COLORS } from '@/constants/theme';

import { styles } from './how-to-play.styles';
import { TUTORIAL_STEPS } from './tutorial-steps';

interface TutorialIndicatorsProps {
  currentIndex: number;
  onSelect: (index: number) => void;
}

export function TutorialIndicators({
  currentIndex,
  onSelect,
}: TutorialIndicatorsProps) {
  return (
    <View style={styles.indicatorContainer}>
      {TUTORIAL_STEPS.map((_, index) => (
        <Pressable key={index} onPress={() => onSelect(index)}>
          <View
            style={[
              styles.indicator,
              index === currentIndex && styles.indicatorActive,
              index <= currentIndex && {
                backgroundColor: COLORS.greenColor,
              },
            ]}
          />
        </Pressable>
      ))}
    </View>
  );
}
