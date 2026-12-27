import { useState } from 'react';
import { Image, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { FadeInView } from '@/shared/components/fade-in-view';
import { Header } from '@/shared/components/header';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { useUpdatePlayer } from '@/shared/hooks/use-update-player';
import { trackEvent } from '@/utils/analytics';

import { useKillContest } from '../../hooks/use-kill-contest';
import { ConfirmationModal } from '../modals/confirmation-modal';

import { styles } from './dying.styles';

export function Dying() {
  const insets = useSafeAreaInsets();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const updatePlayer = useUpdatePlayer();
  const killContest = useKillContest();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { t } = useTranslation();

  const handleApproveKill = () => {
    trackEvent.track('Death Confirmed');
    updatePlayer.mutate(
      { id: session.data?.currentPlayer?.id, status: 'KILLED' },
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
    killContest.mutate(session.data?.currentPlayer?.id, {
      onError: handleError,
    });
  };

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={session.isPending}
              onRefresh={() => void session.refetch()}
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
