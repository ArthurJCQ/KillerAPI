import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';

import { COLORS } from '@/constants/theme';
import { FadeInView } from '@/shared/components/FadeInView';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { LoadingState } from '../../shared/components/LoadingState';

import { Footer } from './Footer';
import { Hero } from './Hero';
import { SettingsButton } from './SettingsButton';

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
            onRefresh={session.refetch}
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
