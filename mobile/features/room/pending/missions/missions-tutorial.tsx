import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { useTranslation } from '@/locales/translate';

import { styles } from './missions-tutorial.styles';

export function MissionsTutorial() {
  const { t } = useTranslation();

  return (
    <View style={styles.tutorialContainer}>
      <Text style={styles.tutorialTitle}>
        {t('pending_room.missions.tutorial.title')}
      </Text>

      <Image
        source={require('./images/create-mission.png')}
        style={styles.image}
      />

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {t('pending_room.missions.tutorial.tip1.title')}
          </Text>
          <Text style={styles.tipText}>
            {t('pending_room.missions.tutorial.tip1.description')}
          </Text>
        </View>
      </View>

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {t('pending_room.missions.tutorial.tip2.title')}
          </Text>
          <Text style={styles.tipText}>
            {t('pending_room.missions.tutorial.tip2.description')}
          </Text>
        </View>
      </View>

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {t('pending_room.missions.tutorial.tip3.title')}
          </Text>
          <Text style={styles.tipText}>
            {t('pending_room.missions.tutorial.tip3.description')}
          </Text>
        </View>
      </View>

      <View style={styles.examplesContainer}>
        <Text style={styles.examplesTitle}>
          {t('pending_room.missions.tutorial.examples.title')}
        </Text>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {t('pending_room.missions.tutorial.examples.example1')}
          </Text>
        </View>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {t('pending_room.missions.tutorial.examples.example2')}
          </Text>
        </View>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {t('pending_room.missions.tutorial.examples.example3')}
          </Text>
        </View>
      </View>
    </View>
  );
}
