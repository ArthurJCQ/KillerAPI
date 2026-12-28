import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  playersSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 15,
  },
  playersContainer: {
    gap: 12,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerInfo: {
    flex: 1,
    marginLeft: 15,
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
  adminBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
    backgroundColor: COLORS.primaryBackgroundColor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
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
    color: COLORS.textSecondaryColor,
  },
  readyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 4,
  },
  readyBadgeActive: {
    backgroundColor: '#E8F5E9',
  },
  readyBadgeInactive: {
    backgroundColor: '#FFEBEE',
  },
  readyIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  readyIndicatorActive: {
    backgroundColor: '#4CAF50',
  },
  readyIndicatorInactive: {
    backgroundColor: '#F44336',
  },
  readyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  readyTextActive: {
    color: '#2E7D32',
  },
  readyTextInactive: {
    color: '#C62828',
  },
});
