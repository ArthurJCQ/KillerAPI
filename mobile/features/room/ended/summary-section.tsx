import { Text, View } from 'react-native';

import { m } from '@/paraglide/messages';

import { styles } from './room.styles';

interface SummarySectionProps {
  playersCount: number;
  missionsCount: number;
}

export function SummarySection({
  playersCount,
  missionsCount,
}: SummarySectionProps) {
  return (
    <View style={styles.summarySection}>
      <Text style={styles.sectionTitle}>{m.ended_room_summary()}</Text>
      <View style={styles.summaryGrid}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{playersCount}</Text>
          <Text style={styles.summaryLabel}>{m.ended_room_players()}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{missionsCount}</Text>
          <Text style={styles.summaryLabel}>{m.ended_room_missions()}</Text>
        </View>
      </View>
    </View>
  );
}
