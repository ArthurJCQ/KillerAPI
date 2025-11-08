import { useTranslation } from '@miskoune/translate';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';

import { COLORS } from '@/constants/theme';
import SettingsIcon from '@/shared/assets/icons/settings.svg';
import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { useGetSession } from '@/shared/hooks/useGetSession';

import { useGetRoom } from '../../hooks/useGetRoom';
import { PlayerList } from '../player-list';

export function Spectating() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);
  const { t } = useTranslation();

  const handleRefresh = () => {
    session.refetch();
    room.refetch();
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
              refreshing={session.isPending || room.isPending}
              onRefresh={handleRefresh}
            />
          }
        >
          <Header
            title={t('in_game.spectating_view.title')}
            rightAction={{
              icon: SettingsIcon,
              onPress: () => router.push(`/room/${roomId}/in-game/settings`),
            }}
          />
          {/* Game Master Info */}
          <View style={styles.gameMasterCard}>
            <Image
              source={require('./images/admin.png')}
              style={styles.image}
            />
            <Text style={styles.game_master_title}>
              {t('in_game.spectating_view.game_master_title')}
            </Text>
            <Text style={styles.game_master_description}>
              {t('in_game.spectating_view.game_master_description')}
            </Text>
          </View>

          {/* End Game Condition */}
          <View style={styles.endGameCard}>
            <Text style={styles.endGameTitle}>
              {t('in_game.spectating_view.victory_condition_title')}
            </Text>
            <Text style={styles.endGameDescription}>
              {t('in_game.spectating_view.victory_condition_description')}
            </Text>
          </View>

          <PlayerList />
        </ScrollView>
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
    paddingBottom: 20,
  },
  image: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 20,
  },
  gameMasterCard: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    margin: 20,
  },
  game_master_title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
    textAlign: 'center',
  },
  game_master_description: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
    textAlign: 'center',
  },
  endGameCard: {
    backgroundColor: '#1E3A2E',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  endGameTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 8,
  },
  endGameDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    lineHeight: 20,
  },
});
