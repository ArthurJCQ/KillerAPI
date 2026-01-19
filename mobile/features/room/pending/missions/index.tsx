import { useTranslation } from '@miskoune/translate';
import { router } from 'expo-router';
import { View, StyleSheet, ScrollView } from 'react-native';

import { COLORS } from '@/constants/theme';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { CreateMissionSection } from './CreateMissionSection';
import { MissionsListSection } from './MissionsListSection';
import { MissionsTutorial } from './MissionsTutorial';

export function Missions() {
  const session = useGetSession();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          title={t('pending_room.missions.title')}
          rightAction={{
            icon: CloseIcon,
            onPress: () => router.back(),
            testID: 'close-missions-icon',
          }}
        />
        <FadeInView style={styles.content}>
          <CreateMissionSection />
          <MissionsListSection
            missions={session.data?.currentPlayer?.authoredMissions || []}
          />
          <MissionsTutorial />
        </FadeInView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});
