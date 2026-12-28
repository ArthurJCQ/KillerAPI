import { router } from 'expo-router';
import { View, StyleSheet, ScrollView } from 'react-native';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { FadeInView } from '@/shared/components/fade-in-view';
import { Header } from '@/shared/components/header';
import { useGetSession } from '@/shared/hooks/use-get-session';

import { CreateMissionSection } from './create-mission-section';
import { MissionsListSection } from './missions-list-section';
import { MissionsTutorial } from './missions-tutorial';

export function Missions() {
  const session = useGetSession();
  const closeAction = {
    icon: CloseIcon,
    onPress: () => router.back(),
    testID: 'close-missions-icon',
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          title={m.pending_room_missions_title()}
          rightAction={closeAction}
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
