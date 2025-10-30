import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import SwapIcon from '@/shared/assets/icons/swap.svg';
import { Avatar } from '@/shared/components/Avatar';
import { FadeInView } from '@/shared/components/FadeInView';
import { COLORS } from '@/shared/constants/theme';
import { type Mission } from '@/shared/types/mission';
import { type TargetPlayer } from '@/shared/types/player';

interface MissionViewProps {
  mission: Mission;
  targetPlayer: TargetPlayer;
}

export function MissionView({ mission, targetPlayer }: MissionViewProps) {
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
            <TouchableOpacity onPress={() => {}}>
              <SwapIcon
                height={18}
                width={18}
                color={COLORS.buttonPrimaryColor}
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
    elevation: 8,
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
    elevation: 4,
  },
  warningText: {
    fontSize: 13,
    color: '#FFB3B3',
    lineHeight: 18,
    flex: 1,
    fontWeight: '500',
  },
});
