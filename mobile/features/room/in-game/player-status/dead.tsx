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

import { m } from '@/paraglide/messages';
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
  const handleLeaveRoom = () => {
    leaveRoom.mutate(undefined, { onError: handleError });
  };

  const confirmLeaveRoom = () => {
    Alert.alert(
      m.pending_room_settings_leave_confirm_in_game_title(),
      m.pending_room_settings_leave_confirm_in_game_message(),
      [
        {
          text: m.pending_room_settings_leave_confirm_in_game_cancel(),
          style: 'cancel',
        },
        {
          text: m.pending_room_settings_leave_confirm_in_game_confirm(),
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
          <Header title={m.in_game_dead_view_title()} />

          <View style={styles.mainContent}>
            <Image source={require('./images/dead.png')} style={styles.image} />

            <Text style={styles.description}>
              {m.in_game_dead_view_message()}
            </Text>

            <View style={styles.infoBox}>
              <Text style={styles.info_title}>
                {m.in_game_dead_view_info_title()}
              </Text>
              <Text style={styles.info_text}>
                {m.in_game_dead_view_info_text()}
              </Text>
            </View>

            {room.data?.status === 'ENDED' && (
              <View style={styles.game_endedBox}>
                <Text style={styles.game_endedText}>
                  {m.in_game_dead_view_game_ended()}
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
            text={m.in_game_dead_view_leave_button()}
            isLoading={leaveRoom.isPending}
          />
        </View>
      </FadeInView>
    </View>
  );
}
