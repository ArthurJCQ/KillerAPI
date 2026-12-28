import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 16,
  },
  playerCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  playerInfo: {
    alignItems: 'center',
  },
  avatarContainer: {
    marginBottom: 16,
    alignItems: 'center',
  },
  editAvatarText: {
    fontSize: 20,
    color: COLORS.buttonPrimaryColor,
    fontWeight: '600',
  },
  nameEditContainer: {
    width: '100%',
    marginBottom: 16,
  },
  nameEditButtons: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  leaveButton: {
    backgroundColor: '#FF6B6B',
    borderColor: COLORS.errorColor,
    borderRadius: 12,
    width: '100%',
  },
});
