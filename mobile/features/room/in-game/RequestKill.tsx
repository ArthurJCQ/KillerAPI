import { useTranslation } from '@miskoune/translate';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { COLORS } from '@/constants/theme';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { trackEvent } from '@/utils/analytics';

import { useKillTargetRequest } from '../hooks/useKillTargetRequest';

export function RequestKill() {
  const session = useGetSession();
  const killTargetRequest = useKillTargetRequest();
  const { handleError } = useErrorHandler();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { t } = useTranslation();

  const handleShowConfirmModal = () => {
    setShowConfirmModal(true);
  };

  const handleKillPlayer = () => {
    if (!session.data?.target) return;

    trackEvent.track('Kill Request Sent', {
      targetName: session.data.target.name,
    });
    killTargetRequest.mutate(session.data.id, {
      onError: handleError,
      onSuccess: () => setShowConfirmModal(false),
    });
  };

  const handleCancelKill = () => {
    setShowConfirmModal(false);
  };

  return (
    <View style={[styles.bottomActions]}>
      <Button
        color="primary"
        onPress={handleShowConfirmModal}
        text={t('in_game.request_kill.button')}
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
              {t('in_game.request_kill.title')}
            </Text>

            {/* Target Player Info */}
            {session.data?.target && session.data?.assignedMission && (
              <View style={styles.targetInfo}>
                <Avatar avatarId={session.data.target.avatar} size={60} />
                <View style={styles.targetDetails}>
                  <Text style={styles.targetName}>
                    {session.data.target.name}
                  </Text>
                  <Text style={styles.targetLabel}>
                    {session.data.assignedMission.content}
                  </Text>
                </View>
              </View>
            )}

            <Text style={styles.modalMessage}>
              {t('in_game.request_kill.message', {
                targetName: session.data?.target?.name,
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
                    ? t('in_game.request_kill.sending')
                    : t('in_game.request_kill.send')}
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
  confirmButton: {
    backgroundColor: '#DC2626',
  },
  disabledButton: {
    backgroundColor: '#9CA3AF',
    opacity: 0.6,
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
});
