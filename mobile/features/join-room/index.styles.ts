import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  view: {
    display: 'flex',
    flex: 1,
    paddingHorizontal: 20,
    gap: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
  },
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.textSecondaryColor,
    opacity: 0.3,
  },
  dividerText: {
    marginHorizontal: 10,
    color: COLORS.textSecondaryColor,
    fontSize: 14,
  },
});
