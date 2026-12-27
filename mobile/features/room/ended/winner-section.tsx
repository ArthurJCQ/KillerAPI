import { Text, View } from 'react-native';

import { useTranslation } from '@/locales/translate';
import { Avatar } from '@/shared/components/avatar';
import { type Player } from '@/shared/types/player';

import { styles } from './room.styles';

interface WinnerSectionProps {
  winner: Player;
}

export function WinnerSection({ winner }: WinnerSectionProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.winnerSection}>
      <Text style={styles.winnerTitle}>{t('ended_room.winner')}</Text>
      <View style={styles.winnerCard}>
        <Avatar avatarId={winner.avatar} size={100} />
        <View style={styles.winnerInfo}>
          <Text style={styles.winnerName}>{winner.name}</Text>
          {winner.points !== undefined && (
            <Text style={styles.winnerPoints}>
              {winner.points} {t('ended_room.points')}
            </Text>
          )}
          <Text style={styles.winnerSubtitle}>
            {t('ended_room.congratulations')}
          </Text>
        </View>
      </View>
    </View>
  );
}
