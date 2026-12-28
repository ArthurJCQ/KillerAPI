import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  infoBox: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  info_title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimaryColor,
    marginBottom: 12,
  },
  info_text: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  game_endedBox: {
    backgroundColor: COLORS.buttonPrimaryColor,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  game_endedText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.buttonPrimaryTextColor,
    textAlign: 'center',
  },
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
  image: {
    width: 200,
    height: 200,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.inputBorderColor,
    marginVertical: 20,
  },
});
