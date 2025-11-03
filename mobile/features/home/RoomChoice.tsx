import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { trackEvent } from '@/utils/analytics';

export function RoomChoice() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        <Header
          showBackButton
          title="Choisir une partie"
          onBackPress={() => router.back()}
        />
        <View style={styles.content}>
          <View style={styles.header}>
            <Image
              source={require('./images/room-choice.png')}
              style={styles.image}
            />
            <Text style={styles.subtitle}>
              Créez une nouvelle partie ou rejoignez-en une existante
            </Text>
          </View>
        </View>
      </ScrollView>
      <View
        style={[styles.buttonContainer, { marginBottom: insets.bottom + 10 }]}
      >
        <Button
          color="primary"
          onPress={() => {
            trackEvent.track('Create Room Button Clicked');
            router.push('/create-room');
          }}
          text="Créer une partie"
        />
        <Button
          color="secondary"
          onPress={() => {
            trackEvent.track('Join Room Button Clicked');
            router.push('/join-room');
          }}
          text="Rejoindre une partie"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  image: {
    width: 300,
    height: 300,
    alignSelf: 'center',
  },
  scrollViewContent: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#BECAE8',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    gap: 12,
    paddingHorizontal: 20,
  },
});
