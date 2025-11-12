import { useTranslation } from '@miskoune/translate';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';

interface PermissionDeniedProps {
  onClose: () => void;
  onRequestPermission: () => void;
  onOpenSettings: () => void;
}

export function PermissionDenied({
  onClose,
  onRequestPermission,
  onOpenSettings,
}: PermissionDeniedProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView>
        <Header
          title={t('join_room.scanner.title')}
          showBackButton
          onBackPress={onClose}
        />
        <View style={styles.messageContainer}>
          <Image
            source={require('./images/camera-permission.png')}
            style={styles.image}
          />
          <Text style={styles.permissionTitle}>
            {t('join_room.scanner.permission_denied')}
          </Text>
          <Text style={styles.permissionMessage}>
            {t('join_room.scanner.permission_message')}
          </Text>
          <View style={styles.permissionButton}>
            <Button
              color="secondary"
              onPress={onRequestPermission}
              text={t('join_room.scanner.grant_permission')}
            />
          </View>
          <View style={styles.permissionButton}>
            <Button
              color="primary"
              onPress={onOpenSettings}
              text={t('join_room.scanner.open_settings')}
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
  image: {
    height: 200,
    width: 200,
  },
  messageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textPrimaryColor,
    marginBottom: 12,
    textAlign: 'center',
  },
  permissionMessage: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  permissionButton: {
    marginTop: 12,
    width: '100%',
  },
});
