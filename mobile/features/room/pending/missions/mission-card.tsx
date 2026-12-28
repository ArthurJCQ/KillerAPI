import { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import { type Mission } from '@/shared/types/mission';

interface MissionCardProps {
  mission: Mission;
  onDelete: (missionId: number) => void;
}

export function MissionCard({ mission, onDelete }: MissionCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    onDelete(mission.id);
  };

  return (
    <View style={styles.missionCard}>
      <View style={styles.missionContent}>
        <Text style={styles.missionText}>{mission.content}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        disabled={isDeleting}
      >
        {isDeleting ? (
          <ActivityIndicator size="small" color={COLORS.textSecondaryColor} />
        ) : (
          <Text style={styles.deleteButtonText}>✕</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  missionCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  missionContent: {
    flex: 1,
    marginRight: 10,
  },
  missionText: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    lineHeight: 22,
  },
  deleteButton: {
    backgroundColor: COLORS.primaryBackgroundColor,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.inputBorderColor,
  },
  deleteButtonText: {
    fontSize: 18,
    color: COLORS.textSecondaryColor,
    fontWeight: '600',
  },
});
