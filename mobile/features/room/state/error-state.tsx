import { Image } from 'expo-image';
import {
  StyleSheet,
  Text,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';

interface ErrorStateProps {
  refresh: () => void;
  leaveRoom: () => void;
  refreshLoading: boolean;
  leaveRoomLoading: boolean;
}

export function ErrorState({
  refresh,
  leaveRoom,
  refreshLoading,
  leaveRoomLoading,
}: ErrorStateProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={
          <RefreshControl refreshing={refreshLoading} onRefresh={refresh} />
        }
      >
        <Header title={t('error_state.title')} />
        <View style={styles.errorContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={require('./images/room-error.png')}
              style={styles.image}
            />
            <Text style={styles.errorText}>{t('error_state.message')}</Text>
          </View>
          <View
            style={[styles.buttonsContainer, { marginBottom: insets.bottom }]}
          >
            <Button
              color="primary"
              onPress={refresh}
              text={t('error_state.refresh')}
              disabled={refreshLoading}
              isLoading={refreshLoading}
            />
            <Button
              color="secondary"
              onPress={leaveRoom}
              text={t('error_state.action')}
              disabled={leaveRoomLoading}
              isLoading={leaveRoomLoading}
            />
          </View>
        </View>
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
    flexGrow: 1,
    paddingBottom: 20,
  },
  errorContainer: {
    flex: 1,
    flexGrow: 1,

    marginHorizontal: 20,
    gap: 10,
    textAlign: 'center',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: COLORS.textPrimaryColor,
    fontSize: 16,
    textAlign: 'center',
  },
  image: {
    height: 300,
    width: 300,
    alignSelf: 'center',
  },
  buttonsContainer: {
    gap: 10,
  },
});
