import { useTranslation } from '@miskoune/translate';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { type TranslationKey } from '@/locales';
import { Header } from '@/shared/components/Header';

export function PointsExplanation() {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const sections = [
    { key: 'basic_elimination' },
    { key: 'mission_switch' },
  ] as const;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollViewContent,
          { paddingBottom: insets.bottom + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title={t('in_game.points_explanation.title')}
          showBackButton
          onBackPress={() => router.back()}
        />

        <View style={styles.content}>
          {sections.map((section) => {
            const hasPoints = ['basic_elimination', 'mission_switch'].includes(
              section.key,
            );

            return (
              <View key={section.key} style={styles.sectionCard}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>
                    {t(
                      `in_game.points_explanation.sections.${section.key}.title`,
                    )}
                  </Text>
                </View>
                <Text style={styles.sectionDescription}>
                  {t(
                    `in_game.points_explanation.sections.${section.key}.description`,
                  )}
                  {hasPoints && (
                    <Text style={styles.pointsHighlight}>
                      {t(
                        `in_game.points_explanation.sections.${section.key}.points` as TranslationKey,
                      )}
                    </Text>
                  )}
                </Text>
              </View>
            );
          })}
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
