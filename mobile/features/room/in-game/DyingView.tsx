import { useTranslation } from '@miskoune/translate';
import { useState } from 'react';
import {
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useUpdatePlayer } from '@/shared/hooks/useUpdatePlayer';
import { type Session } from '@/shared/types/session';
import { trackEvent } from '@/utils/analytics';

import { useKillContest } from '../hooks/useKillContest';

import { ConfirmationModal } from './modals/ConfirmationModal';

interface DyingViewProps {
  session: Session;
}

export function DyingView({ session }: DyingViewProps) {
  const insets = useSafeAreaInsets();
  const { handleError } = useErrorHandler();
  const sessionQuery = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const killContest = useKillContest();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { t } = useTranslation();

  const handleApproveKill = () => {
    trackEvent.track('Death Confirmed');
    updatePlayer.mutate(
      { id: session.id, status: 'KILLED' },
      { onError: handleError, onSuccess: () => setShowConfirmModal(false) },
    );
  };

  const handleShowConfirmModal = () => {
    setShowConfirmModal(true);
  };

  const handleCancelConfirm = () => {
    setShowConfirmModal(false);
  };

  const handleContestKill = () => {
    trackEvent.track('Kill Contested');
    killContest.mutate(session.id, { onError: handleError });
  };

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={sessionQuery.isPending}
              onRefresh={sessionQuery.refetch}
            />
          }
        >
          <Header title={t('in_game.dying_view.title')} />

          <View style={styles.mainContent}>
            <Image
              source={require('./images/dying.png')}
              style={styles.image}
            />

            <Text style={styles.title}>{t('in_game.dying_view.subtitle')}</Text>

            <Text style={styles.description}>
              {t('in_game.dying_view.description')}
            </Text>
          </View>
        </ScrollView>

        <View style={[styles.bottomActions, { paddingBottom: insets.bottom }]}>
          <Button
            color="primary"
            onPress={handleShowConfirmModal}
            text={t('in_game.dying_view.confirm_death')}
          />
          <Button
            color="secondary"
            onPress={handleContestKill}
            text={t('in_game.dying_view.contest')}
            disabled={killContest.isPending}
          />
        </View>
      </FadeInView>

      <ConfirmationModal
        visible={showConfirmModal}
        title={t('in_game.dying_view.confirm_modal.title')}
        message={t('in_game.dying_view.confirm_modal.message')}
        confirmText={
          updatePlayer.isPending
            ? t('in_game.dying_view.confirm_modal.confirming')
            : t('in_game.dying_view.confirm_modal.confirm')
        }
        isLoading={updatePlayer.isPending}
        onConfirm={handleApproveKill}
        onCancel={handleCancelConfirm}
      />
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
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  mainContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  image: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },

  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
});
