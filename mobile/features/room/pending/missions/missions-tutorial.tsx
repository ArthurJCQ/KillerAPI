import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { m } from '@/paraglide/messages';

import { styles } from './missions-tutorial.styles';

export function MissionsTutorial() {
  return (
    <View style={styles.tutorialContainer}>
      <Text style={styles.tutorialTitle}>
        {m.pending_room_missions_tutorial_title()}
      </Text>

      <Image
        source={require('./images/create-mission.png')}
        style={styles.image}
      />

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {m.pending_room_missions_tutorial_tip1_title()}
          </Text>
          <Text style={styles.tipText}>
            {m.pending_room_missions_tutorial_tip1_description()}
          </Text>
        </View>
      </View>

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {m.pending_room_missions_tutorial_tip2_title()}
          </Text>
          <Text style={styles.tipText}>
            {m.pending_room_missions_tutorial_tip2_description()}
          </Text>
        </View>
      </View>

      <View style={styles.tipContainer}>
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>
            {m.pending_room_missions_tutorial_tip3_title()}
          </Text>
          <Text style={styles.tipText}>
            {m.pending_room_missions_tutorial_tip3_description()}
          </Text>
        </View>
      </View>

      <View style={styles.examplesContainer}>
        <Text style={styles.examplesTitle}>
          {m.pending_room_missions_tutorial_examples_title()}
        </Text>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {m.pending_room_missions_tutorial_examples_example1()}
          </Text>
        </View>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {m.pending_room_missions_tutorial_examples_example2()}
          </Text>
        </View>
        <View style={styles.exampleItem}>
          <Text style={styles.exampleBullet}>•</Text>
          <Text style={styles.exampleText}>
            {m.pending_room_missions_tutorial_examples_example3()}
          </Text>
        </View>
      </View>
    </View>
  );
}
