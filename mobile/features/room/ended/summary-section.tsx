import { Text, View } from 'react-native';

import { useTranslation } from '@/locales/translate';

import { styles } from './room.styles';

interface SummarySectionProps {
  playersCount: number;
  missionsCount: number;
}

export function SummarySection({
  playersCount,
  missionsCount,
}: SummarySectionProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.summarySection}>
      <Text style={styles.sectionTitle}>{t('ended_room.summary')}</Text>
      <View style={styles.summaryGrid}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{playersCount}</Text>
          <Text style={styles.summaryLabel}>{t('ended_room.players')}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{missionsCount}</Text>
          <Text style={styles.summaryLabel}>{t('ended_room.missions')}</Text>
        </View>
      </View>
    </View>
  );
}
