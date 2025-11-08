import { useTranslation } from '@miskoune/translate';
import { useLocalSearchParams } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { useGetRoom } from '../../hooks/useGetRoom';
import { useLeaveRoom } from '../../hooks/useLeaveRoom';
import { PlayerList } from '../player-list';
import { PlayerScore } from '../PlayerScore';

export function Dead() {
  const insets = useSafeAreaInsets();
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { t } = useTranslation();

  const handleLeaveRoom = () => {
    leaveRoom.mutate(session.data?.id, { onError: handleError });
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      t('pending_room.settings.leave_confirm_in_game.title'),
      t('pending_room.settings.leave_confirm_in_game.message'),
      [
        {
          text: t('pending_room.settings.leave_confirm_in_game.cancel'),
          style: 'cancel',
        },
        {
          text: t('pending_room.settings.leave_confirm_in_game.confirm'),
          style: 'destructive',
          onPress: handleLeaveRoom,
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <FadeInView style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={session.isPending}
              onRefresh={session.refetch}
            />
          }
        >
          <Header title={t('in_game.dead_view.title')} />

          <View style={styles.mainContent}>
            <Image source={require('./images/dead.png')} style={styles.image} />

            <Text style={styles.description}>
              {t('in_game.dead_view.message')}
            </Text>

            <View style={styles.infoBox}>
              <Text style={styles.info_title}>
                {t('in_game.dead_view.info_title')}
              </Text>
              <Text style={styles.info_text}>
                {t('in_game.dead_view.info_text')}
              </Text>
            </View>

            {room.data?.status === 'ENDED' && (
              <View style={styles.game_endedBox}>
                <Text style={styles.game_endedText}>
                  {t('in_game.dead_view.game_ended')}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.divider} />
          <PlayerScore />
          <PlayerList />
        </ScrollView>

        <View style={[styles.bottomActions, { paddingBottom: insets.bottom }]}>
          <Button
            color="primary"
            onPress={confirmLeaveRoom}
            text={t('in_game.dead_view.leave_button')}
            isLoading={leaveRoom.isPending}
          />
        </View>
      </FadeInView>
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
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  infoBox: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  info_title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textPrimaryColor,
    marginBottom: 12,
  },
  info_text: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
  game_endedBox: {
    backgroundColor: COLORS.buttonPrimaryColor,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  game_endedText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.buttonPrimaryTextColor,
    textAlign: 'center',
  },
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
  image: {
    width: 200,
    height: 200,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.inputBorderColor,
    marginVertical: 20,
  },
});
