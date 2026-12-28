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
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
  image: {
    height: 200,
    width: 200,
    alignSelf: 'center',
  },
  modeSection: {
    gap: 5,
  },
  modeCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.inputBorderColor,
    padding: 16,
    marginBottom: 8,
  },
  modeCardSelected: {
    borderColor: COLORS.greenColor,
    backgroundColor: COLORS.greenColor + '20',
  },
  modeCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  prosList: {
    gap: 8,
    marginTop: 12,
  },
  prosItem: {
    fontSize: 14,
    color: COLORS.greenColor,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.inputBorderColor,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: COLORS.greenColor,
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.greenColor,
  },
  modeCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
    flex: 1,
  },
  modeCardTitleSelected: {
    color: COLORS.greenColor,
  },
  modeCardDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  modeCardDescriptionSelected: {
    color: COLORS.textPrimaryColor,
  },
});
