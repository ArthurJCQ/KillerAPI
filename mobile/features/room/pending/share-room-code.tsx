import * as Clipboard from 'expo-clipboard';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { JOIN_ROOM_DEEP_LINK } from '@/constants/deeplinks';
import { COLORS } from '@/constants/theme';
import { useTranslation } from '@/locales/translate';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { Button } from '@/shared/components/button';
import { Header } from '@/shared/components/header';

export function ShareRoomCode() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const { t } = useTranslation();

  if (!roomId) {
    return null;
  }

  const deepLinkUrl = JOIN_ROOM_DEEP_LINK.replace('{{roomCode}}', roomId);

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(roomId);
    Alert.alert(
      t('pending_room.share_code.copied'),
      t('pending_room.share_code.copied_message', { roomCode: roomId }),
    );
  };

  const closeAction = {
    icon: CloseIcon,
    onPress: () => router.back(),
    testID: 'close-share-room-code-icon',
  };

  return (
    <View style={styles.container}>
      <Header
        title={t('pending_room.share_code.title')}
        rightAction={closeAction}
      />
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('./images/share-room-code.png')}
          style={styles.image}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('pending_room.share_code.qr_title')}
          </Text>
          <Text style={styles.sectionDescription}>
            {t('pending_room.share_code.qr_description')}
          </Text>
          <View style={styles.qrContainer}>
            <QRCode value={deepLinkUrl} size={150} backgroundColor="white" />
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t('pending_room.share_code.code_title')}
          </Text>
          <Text style={styles.sectionDescription}>
            {t('pending_room.share_code.code_description')}
          </Text>
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>{roomId}</Text>
          </View>
          <Button
            color="secondary"
            onPress={handleCopyCode}
            text={t('pending_room.share_code.copy_button')}
          />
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
  image: {
    height: 150,
    width: 150,
    alignSelf: 'center',
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  section: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimaryColor,
    marginBottom: 8,
    textAlign: 'center',
  },
  sectionDescription: {
    fontSize: 14,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    marginBottom: 20,
  },
  qrContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.inputBorderColor,
    marginBottom: 30,
  },
  codeContainer: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
  },
  codeText: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    letterSpacing: 4,
  },
});
