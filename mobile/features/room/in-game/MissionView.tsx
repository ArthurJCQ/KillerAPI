import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import SwapIcon from '@/shared/assets/icons/swap.svg';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { type Mission } from '@/shared/types/mission';
import { type TargetPlayer } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useSwitchMission } from '../hooks/useSwitchMission';

interface MissionViewProps {
  mission: Mission;
  targetPlayer: TargetPlayer;
}

export function MissionView({ mission, targetPlayer }: MissionViewProps) {
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const switchMission = useSwitchMission();
  const { handleError } = useErrorHandler();
  const session = useGetSession();

  const handleShowSwitchModal = () => {
    if (session.data?.missionSwitchUsed) {
      return Alert.alert(
        'Vous avez déjà changé de mission pour cette cible.',
        "Vous ne pouvez changer de mission qu'une seule fois par cible.",
        [{ text: 'OK', style: 'cancel' }],
      );
    }
    setShowSwitchModal(true);
  };

  const handleCancelSwitch = () => {
    setShowSwitchModal(false);
  };

  const handleConfirmSwitch = () => {
    if (!session.data?.id) return;

    trackEvent.track('Mission Switched', {
      oldMission: mission.content,
    });
    switchMission.mutate(session.data.id, {
      onError: handleError,
      onSuccess: () => {
        setShowSwitchModal(false);
      },
    });
  };
  return (
    <FadeInView style={styles.container}>
      <View style={styles.missionContainer}>
        {/* Target Player Card */}
        <View style={styles.targetPlayerCard}>
          <Avatar
            avatarId={targetPlayer.avatar}
            size={160}
            style={{ backgroundColor: 'transparent' }}
          />
          <View style={styles.targetPlayerInfo}>
            <Text style={styles.headerSubtitle}>Votre cible est </Text>
            <Text style={styles.targetPlayerName}>{targetPlayer.name}</Text>
          </View>
        </View>

        {/* Mission Card */}
        <View style={styles.missionCard}>
          <Text style={styles.missionTitle}>
            Mission que doit remplir votre cible :
          </Text>
          <View style={styles.missionContentContainer}>
            <Text style={styles.missionContent}>{mission.content}</Text>
            <TouchableOpacity onPress={handleShowSwitchModal}>
              <SwapIcon
                height={18}
                width={18}
                color={
                  session.data?.missionSwitchUsed
                    ? COLORS.errorColor
                    : COLORS.buttonPrimaryColor
                }
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Warning */}
        <View style={styles.warningContainer}>
          <Text style={styles.warningText}>
            Attention ! Vous êtes aussi la cible de quelqu'un d'autre. Restez
            vigilant et méfiez-vous des autres joueurs !
          </Text>
        </View>
      </View>

      {/* Switch Mission Modal */}
      <Modal
        visible={showSwitchModal}
        transparent
        animationType="fade"
        onRequestClose={handleCancelSwitch}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleCancelSwitch}
        >
          <TouchableOpacity
            style={styles.modalContent}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCancelSwitch}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Changer de mission</Text>

            {/* Info Section */}
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>
                  Vous ne pouvez changer de mission{' '}
                  <Text style={styles.infoHighlight}>qu'une seule fois</Text>{' '}
                  par cible.
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoText}>
                  En changeant de mission, vous ne gagnerez plus que{' '}
                  <Text style={styles.infoHighlight}>5 points</Text> au lieu de{' '}
                  <Text style={styles.infoHighlight}>10 points</Text> pour cette
                  elimination.
                </Text>
              </View>
            </View>

            {/* Current Mission Display */}
            <View style={styles.currentMissionContainer}>
              <Text style={styles.currentMissionLabel}>Mission actuelle :</Text>
              <Text style={styles.currentMissionText}>{mission.content}</Text>
            </View>

            <Text style={styles.modalMessage}>
              Voulez-vous vraiment changer de mission ?
            </Text>

            <View style={styles.modalButtons}>
              <Button
                text="Confirmer"
                onPress={handleConfirmSwitch}
                color="secondary"
                isLoading={switchMission.isPending}
              />
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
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

  // Target Player Card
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

  // Mission Card
  missionCard: {
    borderRadius: 20,
    paddingVertical: 20,
  },
  missionTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondaryColor,
    marginBottom: 6,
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
    fontSize: 14,
    color: COLORS.textPrimaryColor,
    flex: 1,
    fontWeight: '400',
    textAlign: 'justify',
  },

  // Warning
  warningContainer: {
    backgroundColor: '#2B1D1A',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#FF6B6B',
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  warningText: {
    fontSize: 13,
    color: '#FFB3B3',
    lineHeight: 18,
    flex: 1,
    fontWeight: '500',
  },

  // Modal Styles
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
  infoHighlight: {
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
  },
  currentMissionContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  currentMissionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondaryColor,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  currentMissionText: {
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
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
});
