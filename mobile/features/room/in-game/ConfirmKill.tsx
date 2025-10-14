import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { COLORS } from '@/shared/constants/theme';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { type Session } from '@/shared/types/session';

import { useKillTargetRequest } from '../hooks/useKillTargetRequest';

interface ConfirmKillProps {
  session: Session;
}

export function ConfirmKill({ session }: ConfirmKillProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const killTargetRequest = useKillTargetRequest();
  const { handleError } = useErrorHandler();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleShowConfirmModal = () => {
    setShowConfirmModal(true);
  };

  const handleKillPlayer = () => {
    if (!session.target) return;

    killTargetRequest.mutate(session.target.id, {
      onError: handleError,
      onSuccess: () => setShowConfirmModal(false),
    });
  };

  const handleCancelKill = () => {
    setShowConfirmModal(false);
  };

  return (
    <View style={[styles.bottomActions, { paddingBottom: insets.bottom }]}>
      <Button
        color="primary"
        onPress={handleShowConfirmModal}
        text="Éliminer ma cible"
      />

      {/* Confirmation Modal */}
      <Modal
        visible={showConfirmModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelKill}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleCancelKill}
        >
          <TouchableOpacity
            style={styles.modalContent}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCancelKill}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>
              {t('room.kill.target.modal.title')}
            </Text>

            {/* Target Player Info */}
            {session.target && (
              <View style={styles.targetInfo}>
                <Avatar avatarId={session.target.avatar} size={60} />
                <View style={styles.targetDetails}>
                  <Text style={styles.targetName}>{session.target.name}</Text>
                  <Text style={styles.targetLabel}>
                    {t('room.kill.target.your.target')}
                  </Text>
                </View>
              </View>
            )}

            {/* Mission Info */}
            {session.assignedMission && (
              <View style={styles.missionInfo}>
                <Text style={styles.missionLabel}>
                  {t('room.kill.target.mission.accomplished')}
                </Text>
                <Text style={styles.missionContent}>
                  {session.assignedMission.content}
                </Text>
              </View>
            )}

            <Text style={styles.modalMessage}>
              {t('room.kill.target.notification.message', {
                targetName: session.target?.name,
              })}
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  styles.confirmButton,
                  killTargetRequest.isPending && styles.disabledButton,
                ]}
                onPress={handleKillPlayer}
                disabled={killTargetRequest.isPending}
              >
                <Text style={styles.confirmButtonText}>
                  {killTargetRequest.isPending
                    ? t('room.kill.target.sending')
                    : t('room.kill.target.send.request')}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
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
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
    paddingRight: 40, // Account for close button
  },
  modalMessage: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.inputBorderColor,
  },
  confirmButton: {
    backgroundColor: '#DC2626',
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
    opacity: 0.6,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  targetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 12,
  },
  targetDetails: {
    flex: 1,
  },
  targetName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 4,
  },
  targetLabel: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    fontWeight: '500',
  },
  targetNameInline: {
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
  },
  missionInfo: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  missionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
    marginBottom: 8,
  },
  missionContent: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  modalWarning: {
    fontSize: 14,
    color: '#F59E0B',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
    fontWeight: '500',
  },
});
