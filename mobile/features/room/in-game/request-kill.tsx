import { useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Avatar } from '@/shared/components/avatar';
import { Button } from '@/shared/components/button';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { trackEvent } from '@/utils/analytics';

import { useKillTargetRequest } from '../hooks/use-kill-target-request';

import { styles } from './request-kill.styles';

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
    if (!session.data?.currentPlayer?.target) {
      return;
    }

    trackEvent.track('Kill Request Sent', {
      targetName: session.data.currentPlayer?.target?.name,
    });
    killTargetRequest.mutate(session.data.currentPlayer?.id, {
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
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCancelKill}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>
              {t('in_game.request_kill.title')}
            </Text>

            {session.data?.currentPlayer?.target &&
              session.data?.currentPlayer?.assignedMission && (
                <View style={styles.targetInfo}>
                  <Avatar
                    avatarId={session.data.currentPlayer?.target?.avatar}
                    size={60}
                  />
                  <View style={styles.targetDetails}>
                    <Text style={styles.targetName}>
                      {session.data.currentPlayer?.target?.name}
                    </Text>
                  </View>
                </View>
              )}

            <Text style={styles.modalMessage}>
              {t('in_game.request_kill.message', {
                targetName: session.data?.currentPlayer?.target?.name,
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
