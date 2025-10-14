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

import { FadeInView } from '@/shared/components/FadeInView';
import { Header } from '@/shared/components/Header';
import { COLORS } from '@/shared/constants/theme';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { useTranslation } from '@/translations';

import { useGetRoom } from '../hooks/useGetRoom';

import { GameStats } from './GameStats';
import SettingsIcon from './icons/settings.svg';

export function SpectatingView() {
  const { t } = useTranslation();
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const session = useGetSession();
  const room = useGetRoom(roomId);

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
              refreshing={session.isFetching || room.isFetching}
              onRefresh={handleRefresh}
            />
          }
        >
          <Header
            title="Mode Spectateur"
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
            <Text style={styles.gameMasterTitle}>
              {t('room.game.master.title')}
            </Text>
            <Text style={styles.gameMasterDescription}>
              En tant que maître de jeu, vous pouvez observer le déroulement de
              la partie en temps réel. Les joueurs ne savent pas que vous les
              observez.
            </Text>
          </View>

          {/* End Game Condition */}
          <View style={styles.endGameCard}>
            <Text style={styles.endGameTitle}>🏆 Condition de victoire</Text>
            <Text style={styles.endGameDescription}>
              La partie se termine quand il ne reste qu'un seul joueur vivant,
              qui sera déclaré vainqueur.
            </Text>
          </View>

          <GameStats />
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
  gameMasterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
    textAlign: 'center',
  },
  gameMasterDescription: {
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
