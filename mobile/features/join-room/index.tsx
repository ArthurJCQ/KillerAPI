import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ScrollView, Text, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';
import { Input } from '@/shared/components/input';
import { useErrorHandler } from '@/shared/hooks/use-error-handler';
import { trackEvent } from '@/utils/analytics';

import { useJoinRoom } from './hooks/use-join-room';
import { styles } from './index.styles';
import { QRCodeScanner } from './qr-code-scanner';

export function JoinRoom() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const [roomCode, setRoomCode] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const { handleError } = useErrorHandler();
  const insets = useSafeAreaInsets();
  const joinRoom = useJoinRoom();
  const { t } = useTranslation();

  useEffect(() => {
    if (code) {
      setRoomCode(code);
    }
  }, [code]);

  const handleRoomName = () => {
    trackEvent.track('Room Joined', { roomCode });
    joinRoom.mutate(roomCode, {
      onSuccess: () => {
        router.push(`/room/${roomCode}/pending`);
        trackEvent.track('Room Joined - Success', { roomCode });
      },
      onError: (error) => {
        trackEvent.track('Room Joined - Failed', { roomCode });
        handleError(error);
      },
    });
  };

  const handleBackPress = () => {
    if (code) {
      trackEvent.track('Deep Link - Room Join - Canceled', { roomCode });
      router.dismissTo('/');
    } else {
      router.back();
    }
  };

  const handleQRCodeScanned = (scannedCode: string) => {
    trackEvent.track('QR Code Scanned', { roomCode: scannedCode });
    setRoomCode(scannedCode);
    setShowScanner(false);
  };

  const handleOpenScanner = () => {
    trackEvent.track('Open QR Scanner');
    setShowScanner(true);
  };

  return (
    <View style={[styles.content]}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <Header
          title={t('join_room.title')}
          showBackButton
          onBackPress={handleBackPress}
        />
        <View style={styles.view}>
          <Image
            source={require('./images/join-room.png')}
            style={styles.image}
          />

          <Button
            color="primary"
            onPress={handleOpenScanner}
            text={t('join_room.scan_qr')}
          />

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>
              {t('join_room.or_enter_code')}
            </Text>
            <View style={styles.dividerLine} />
          </View>

          <Input
            label={t('join_room.code_label')}
            value={roomCode}
            setValue={(name) => setRoomCode(name)}
            autoFocus={false}
            testID="room-code-input"
          />
        </View>

        <View
          style={[styles.buttonContainer, { marginBottom: insets.bottom + 10 }]}
        >
          <Button
            disabled={!roomCode || joinRoom.isPending}
            color="secondary"
            onPress={handleRoomName}
            text={t('join_room.join_button')}
            isLoading={joinRoom.isPending}
          />
        </View>
      </ScrollView>

      <Modal
        visible={showScanner}
        animationType="slide"
        presentationStyle="fullScreen"
      >
        <QRCodeScanner
          onScanned={handleQRCodeScanned}
          onClose={() => setShowScanner(false)}
        />
      </Modal>
    </View>
  );
}
