import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { type TranslationKey } from '@/locales';
import { useTranslation } from '@/locales/translate';
import { Header } from '@/shared/components/header';

interface PointsSection {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  pointsKey: TranslationKey;
}

const SECTIONS: PointsSection[] = [
  {
    titleKey: 'in_game.points_explanation.sections.basic_elimination.title',
    descriptionKey:
      'in_game.points_explanation.sections.basic_elimination.description',
    pointsKey: 'in_game.points_explanation.sections.basic_elimination.points',
  },
  {
    titleKey: 'in_game.points_explanation.sections.mission_switch.title',
    descriptionKey:
      'in_game.points_explanation.sections.mission_switch.description',
    pointsKey: 'in_game.points_explanation.sections.mission_switch.points',
  },
];

export function PointsExplanation() {
  const { t } = useTranslation();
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
          title={t('in_game.points_explanation.title')}
          showBackButton
          onBackPress={() => router.back()}
        />

        <View style={styles.content}>
          {SECTIONS.map((section) => (
            <View key={section.titleKey} style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{t(section.titleKey)}</Text>
              </View>
              <Text style={styles.sectionDescription}>
                {t(section.descriptionKey)}
                <Text style={styles.pointsHighlight}>
                  {t(section.pointsKey)}
                </Text>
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
