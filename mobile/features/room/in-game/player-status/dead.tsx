import { useLocalSearchParams } from 'expo-router';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Image,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { FadeInView } from '@/shared/components/fade-in-view';
import { Header } from '@/shared/components/header';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { useGetSession } from '@/shared/hooks/use-get-session';

import { useGetRoom } from '../../hooks/use-get-room';
import { useLeaveRoom } from '../../hooks/use-leave-room';
import { PlayerList } from '../player-list';
import { PlayerScore } from '../player-score';

import { styles } from './dead.styles';

export function Dead() {
  const insets = useSafeAreaInsets();
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const { handleError } = useErrorHandler();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const leaveRoom = useLeaveRoom();
  const { t } = useTranslation();

  const handleLeaveRoom = () => {
    leaveRoom.mutate(undefined, { onError: handleError });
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
              onRefresh={() => void session.refetch()}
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
