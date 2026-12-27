import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import SwapIcon from '@/shared/assets/icons/swap.svg';
import { Avatar } from '@/shared/components/avatar';
import { FadeInView } from '@/shared/components/fade-in-view';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { type Mission } from '@/shared/types/mission';
import { type TargetPlayer } from '@/shared/types/player';
import { trackEvent } from '@/utils/analytics';

import { useSwitchMission } from '../hooks/use-switch-mission';

import { styles } from './mission-view.styles';
import { SwitchMissionModal } from './switch-mission-modal';

interface MissionViewProps {
  mission: Mission;
  targetPlayer: TargetPlayer;
  roomId: string;
}

export function MissionView({
  mission,
  targetPlayer,
  roomId,
}: MissionViewProps) {
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const switchMission = useSwitchMission(roomId);
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const { t } = useTranslation();

  const handleShowSwitchModal = () => {
    if (session.data?.currentPlayer?.missionSwitchUsed) {
      return Alert.alert(
        t('in_game.mission_view.switch_mission.already_switched'),
        t('in_game.mission_view.switch_mission.already_switched_message'),
        [{ text: 'OK', style: 'cancel' }],
      );
    }
    setShowSwitchModal(true);
  };

  const handleCancelSwitch = () => {
    setShowSwitchModal(false);
  };

  const handleConfirmSwitch = () => {
    if (!session.data?.currentPlayer?.id) {
      return;
    }

    trackEvent.track('Mission Switched', {
      oldMission: mission.content,
    });
    switchMission.mutate(session.data?.currentPlayer?.id, {
      onError: handleError,
      onSuccess: () => setShowSwitchModal(false),
    });
  };
  return (
    <FadeInView style={styles.container}>
      <View style={styles.missionContainer}>
        <View style={styles.targetPlayerCard}>
          <Avatar
            avatarId={targetPlayer.avatar}
            size={160}
            style={styles.transparentAvatar}
          />
          <View style={styles.targetPlayerInfo}>
            <Text style={styles.headerSubtitle}>
              {t('in_game.mission_view.your_target')}
            </Text>
            <Text style={styles.targetPlayerName}>{targetPlayer.name}</Text>
          </View>
        </View>

        <View style={styles.missionCard}>
          <Text style={styles.missionTitle}>
            {t('in_game.mission_view.mission_label')}
          </Text>
          <View style={styles.missionContentContainer}>
            <Text style={styles.missionContent}>{mission.content}</Text>
            <TouchableOpacity onPress={handleShowSwitchModal}>
              <SwapIcon
                height={18}
                width={18}
                color={
                  session.data?.currentPlayer?.missionSwitchUsed
                    ? COLORS.errorColor
                    : COLORS.buttonPrimaryColor
                }
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <SwitchMissionModal
        visible={showSwitchModal}
        missionContent={mission.content}
        isLoading={switchMission.isPending}
        onCancel={handleCancelSwitch}
        onConfirm={handleConfirmSwitch}
      />
    </FadeInView>
  );
}
