import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';
import { Header } from '@/shared/components/header';

interface PointsSection {
  title: () => string;
  description: () => string;
  points: () => string;
}

const SECTIONS: PointsSection[] = [
  {
    title: m.in_game_points_explanation_sections_basic_elimination_title,
    description:
      m.in_game_points_explanation_sections_basic_elimination_description,
    points: m.in_game_points_explanation_sections_basic_elimination_points,
  },
  {
    title: m.in_game_points_explanation_sections_mission_switch_title,
    description:
      m.in_game_points_explanation_sections_mission_switch_description,
    points: m.in_game_points_explanation_sections_mission_switch_points,
  },
];

export function PointsExplanation() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const scrollContentStyle = [
    styles.scrollViewContent,
    { paddingBottom: insets.bottom + 20 },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={scrollContentStyle}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title={m.in_game_points_explanation_title()}
          showBackButton
          onBackPress={() => router.back()}
        />

        <View style={styles.content}>
          {SECTIONS.map((section) => (
            <View key={section.title()} style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{section.title()}</Text>
              </View>
              <Text style={styles.sectionDescription}>
                {section.description()}
                <Text style={styles.pointsHighlight}>{section.points()}</Text>
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sectionCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.inputBorderColor,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    flex: 1,
  },
  sectionDescription: {
    fontSize: 15,
    color: COLORS.textSecondaryColor,
    lineHeight: 22,
  },
  pointsHighlight: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.buttonPrimaryColor,
  },
});
