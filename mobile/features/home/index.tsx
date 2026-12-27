import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';

import { COLORS } from '@/constants/theme';
import { FadeInView } from '@/shared/components/fade-in-view';
import { useGetSession } from '@/shared/hooks/use-get-session';

import { LoadingState } from '../../shared/components/loading-state';

import { Footer } from './footer';
import { Hero } from './hero';
import { SettingsButton } from './settings-button';

export function Home() {
  const session = useGetSession();

  if (session.isPending) {
    return <LoadingState />;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={session.isPending}
            onRefresh={() => void session.refetch()}
          />
        }
      >
        <FadeInView style={styles.fadeInView}>
          <SettingsButton />
          <Hero />
        </FadeInView>

        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  scrollViewContent: {
    flex: 1,
  },
  fadeInView: {
    flex: 1,
    justifyContent: 'space-between',
  },
});
