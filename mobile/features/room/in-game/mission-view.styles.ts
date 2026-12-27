import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';

export const styles = StyleSheet.create({
  transparentAvatar: {
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  missionContainer: {
    flex: 1,
  },
  headerSubtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.whiteColor,
    textAlign: 'center',
  },
  targetPlayerName: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.errorColor,
    textTransform: 'uppercase',
  },

  targetPlayerCard: {
    borderRadius: 20,
    flexDirection: 'column',
    alignItems: 'center',
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  targetPlayerInfo: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
    gap: 4,
  },

  missionCard: {
    borderRadius: 20,
    paddingVertical: 20,
  },
  missionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textSecondaryColor,
    marginBottom: 8,
    marginLeft: 4,
  },
  missionContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  missionContent: {
    fontSize: 20,
    color: COLORS.buttonPrimaryColor,
    flex: 1,
    fontWeight: '500',
    textAlign: 'justify',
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
    padding: 24,
    width: '90%',
    maxWidth: 400,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.inputBorderColor,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 20,
    paddingRight: 40,
  },
  infoContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textPrimaryColor,
    lineHeight: 20,
  },
  current_missionContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  current_missionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  current_missionText: {
    fontSize: 14,
    color: COLORS.textPrimaryColor,
    lineHeight: 20,
  },
  modalMessage: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 22,
  },
});
