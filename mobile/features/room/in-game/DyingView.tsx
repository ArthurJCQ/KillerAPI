import { useState } from 'react';
import {
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { COLORS } from '@/shared/constants/theme';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { type Session } from '@/shared/types/session';

import { GameStats } from './GameStats';

interface DyingViewProps {
  session: Session;
}

export function DyingView({ session }: DyingViewProps) {
  const insets = useSafeAreaInsets();
  const { handleError } = useErrorHandler();
  const sessionQuery = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleApproveKill = () => {
    updatePlayer.mutate(
      { id: session.id, status: 'KILLED' },
      { onError: handleError, onSuccess: () => setShowConfirmModal(false) },
    );
  };

  const handleShowConfirmModal = () => {
    setShowConfirmModal(true);
  };

  const handleCancelConfirm = () => {
    setShowConfirmModal(false);
  };

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={sessionQuery.isFetching}
              onRefresh={sessionQuery.refetch}
            />
          }
        >
          <Header title="Demande d'élimination" />

          <View style={styles.mainContent}>
            <Image source={require('./images/dead.png')} style={styles.image} />

            <Text style={styles.title}>
              Vous êtes visé par un autre joueur!
            </Text>

            <Text style={styles.description}>
              Un autre joueur prétend vous avoir éliminé. Vous devez confirmer
              ou contester cette élimination.
            </Text>

            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>⚠️ Important</Text>
              <Text style={styles.warningText}>
                • Si vous confirmez, vous serez éliminé définitivement{'\n'}• Si
                vous contestez, l'accusation sera rejetée{'\n'}• Soyez honnête :
                avez-vous vraiment fait la mission ?
              </Text>
            </View>
          </View>

          <GameStats />
        </ScrollView>

        <View style={[styles.bottomActions, { paddingBottom: insets.bottom }]}>
          <Button
            color="primary"
            onPress={handleShowConfirmModal}
            text="Confirmer ma mort"
          />
        </View>
      </FadeInView>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={handleCancelConfirm}
          >
            <TouchableOpacity
              style={styles.modalContent}
              activeOpacity={1}
              onPress={(e) => e.stopPropagation()}
            >
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleCancelConfirm}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>

              <Text style={styles.modalTitle}>Confirmer votre élimination</Text>

              <Text style={styles.modalMessage}>
                Êtes-vous sûr de vouloir confirmer votre élimination ? Cette
                action est irréversible et vous ne pourrez plus participer à
                cette partie.
              </Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={handleCancelConfirm}
                >
                  <Text style={styles.cancelButtonText}>Annuler</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    styles.confirmModalButton,
                    updatePlayer.isPending && styles.disabledButton,
                  ]}
                  onPress={handleApproveKill}
                  disabled={updatePlayer.isPending}
                >
                  <Text style={styles.confirmModalButtonText}>
                    {updatePlayer.isPending ? 'Confirmation...' : 'Confirmer'}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  content: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  mainContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },

  warningBox: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 20,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
  // Modal styles
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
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
    paddingRight: 40,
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
  confirmModalButton: {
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
  confirmModalButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
