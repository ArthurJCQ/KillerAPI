import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  tutorialContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  image: {
    width: 150,
    height: 200,
    alignSelf: 'center',
    flex: 1,
    marginBottom: 20,
  },
  tutorialTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 18,
    textAlign: 'center',
  },
  tipContainer: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  examplesContainer: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
  examplesTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 10,
  },
  exampleItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  exampleBullet: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginRight: 8,
    marginTop: 2,
  },
  exampleText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
