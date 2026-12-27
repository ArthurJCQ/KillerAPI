import { useState } from 'react';
import { Image, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { m } from '@/paraglide/messages';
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
          <Header title={m.in_game_dying_view_title()} />

          <View style={styles.mainContent}>
            <Image
              source={require('./images/dying.png')}
              style={styles.image}
            />

            <Text style={styles.title}>{m.in_game_dying_view_subtitle()}</Text>

            <Text style={styles.description}>
              {m.in_game_dying_view_description()}
            </Text>
          </View>
        </ScrollView>

        <View style={[styles.bottomActions, { paddingBottom: insets.bottom }]}>
          <Button
            color="primary"
            onPress={handleShowConfirmModal}
            text={m.in_game_dying_view_confirm_death()}
          />
          <Button
            color="secondary"
            onPress={handleContestKill}
            text={m.in_game_dying_view_contest()}
            disabled={killContest.isPending}
          />
        </View>
      </FadeInView>

      <ConfirmationModal
        visible={showConfirmModal}
        title={m.in_game_dying_view_confirm_modal_title()}
        message={m.in_game_dying_view_confirm_modal_message()}
        confirmText={
          updatePlayer.isPending
            ? m.in_game_dying_view_confirm_modal_confirming()
            : m.in_game_dying_view_confirm_modal_confirm()
        }
        isLoading={updatePlayer.isPending}
        onConfirm={handleApproveKill}
        onCancel={handleCancelConfirm}
      />
    </View>
  );
}
