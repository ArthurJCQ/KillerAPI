import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    gap: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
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
    marginTop: 12,
    gap: 8,
  },

  playerStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
  },

  adminSection: {
    marginTop: 10,
  },
  adminCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,

    borderWidth: 2,
    borderColor: COLORS.buttonPrimaryColor,
  },
  adminHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.buttonPrimaryColor,
  },
  adminDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    marginBottom: 16,
    lineHeight: 20,
  },
  playersSection: {
    gap: 10,
  },
  playerKickCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    gap: 12,
  },
  playerInfoToKick: {
    flex: 1,
    gap: 4,
  },
  playerNameToKick: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  kickButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  kickButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  modalCloseButton: {
    padding: 8,
  },
  avatarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  avatarOption: {
    width: '30%',
    aspectRatio: 1,
    margin: 5,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackgroundColor,
    position: 'relative',
  },
  selectedAvatarOption: {
    borderWidth: 1,
    borderColor: COLORS.buttonPrimaryColor,
  },
  selectedIndicator: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: COLORS.buttonPrimaryColor,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
