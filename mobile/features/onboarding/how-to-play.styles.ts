import { StyleSheet, Dimensions } from 'react-native';

import { COLORS } from '@/constants/theme';

export const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  view: {
    flex: 1,
  },
  slideContainer: {
    width: SCREEN_WIDTH,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiContainer: {
    marginBottom: 30,
  },
  image: {
    height: 300,
    width: 300,
  },
  card: {
    width: SCREEN_WIDTH - 40,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.inputBorderColor,
  },
  indicatorActive: {
    backgroundColor: COLORS.greenColor,
    width: 24,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    gap: 12,
  },
});
