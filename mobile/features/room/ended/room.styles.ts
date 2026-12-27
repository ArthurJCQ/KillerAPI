import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flexGrow: 1,
    padding: 20,
  },
  content: {
    flex: 1,
  },

  winnerSection: {
    marginBottom: 30,
    alignItems: 'center',
  },
  winnerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 20,
    textAlign: 'center',
  },
  winnerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: COLORS.buttonPrimaryColor,
  },
  winnerInfo: {
    alignItems: 'center',
    marginTop: 16,
  },
  winnerName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 4,
  },
  winnerSubtitle: {
    fontSize: 16,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '600',
  },
  winnerPoints: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
    marginBottom: 8,
  },

  summarySection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    fontWeight: '500',
  },

  playersSection: {
    marginBottom: 30,
  },
  playersContainer: {
    gap: 12,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerRank: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  playerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  playerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  playerName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    flexShrink: 1,
  },
  winnerBadge: {
    fontSize: 20,
  },
  youBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    backgroundColor: COLORS.buttonSecondaryColor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  playerStatus: {
    fontSize: 14,
    fontWeight: '500',
  },
  playerDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  playerDetailsSeparator: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
  },
  playerPoints: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
  },

  actionsSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
});
