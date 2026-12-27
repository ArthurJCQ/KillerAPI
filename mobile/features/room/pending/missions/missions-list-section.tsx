import { Text, View, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { type Mission } from '@/shared/types/mission';
import { trackEvent } from '@/utils/analytics';

import { useDeleteMission } from '../hooks/use-delete-mission';

import { MissionCard } from './mission-card';

interface MissionsListSectionProps {
  missions: Mission[];
}

export function MissionsListSection({ missions }: MissionsListSectionProps) {
  const { handleError } = useErrorHandler();
  const deleteMission = useDeleteMission();
  const { t } = useTranslation();

  const handleDeleteMission = (missionId: number) => {
    trackEvent.track('Mission Deleted', { from: 'pending_room' });

    deleteMission.mutate(missionId, {
      onError: handleError,
    });
  };

  if (missions.length === 0) {
    return null;
  }

  return (
    <View style={styles.missionsListSection}>
      <Text style={styles.sectionTitle}>
        {t('pending_room.missions.count', { count: missions.length })}
      </Text>

      <View style={styles.missionsContainer}>
        {missions.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            onDelete={handleDeleteMission}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  missionsListSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
  },
  missionsContainer: {
    gap: 12,
  },
});
