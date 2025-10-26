import { View, StyleSheet } from 'react-native';

import { COLORS } from '@/shared/constants/theme';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export function ProgressIndicator({ currentStep, totalSteps }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index < currentStep && styles.dotActive,
            index === currentStep && styles.dotCurrent,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.inputBorderColor,
  },
  dotActive: {
    backgroundColor: COLORS.buttonPrimaryColor,
  },
  dotCurrent: {
    backgroundColor: COLORS.buttonPrimaryColor,
    width: 24,
  },
});

