import { useTranslation } from '@miskoune/translate';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet, Text, View, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Header } from '@/shared/components/Header';

import { LoadingPermissionView } from './LoadingPermissionView';
import { PermissionDenied } from './permission-denied';

interface QRCodeScannerProps {
  onScanned: (roomCode: string) => void;
  onClose: () => void;
}

export function QRCodeScanner({ onScanned, onClose }: QRCodeScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);

    // Extract room code from the scanned data
    // Expected format: killerparty://join-room?code=ROOMCODE or just ROOMCODE
    let roomCode = data;

    if (data.includes('join-room?code=')) {
      const match = data.match(/code=([^&]+)/);
      if (match && match[1]) {
        roomCode = match[1];
      }
    }

    onScanned(roomCode);
  };

  const handleOpenSettings = () => {
    Linking.openSettings();
  };

  if (!permission) {
    // Camera permissions are still loading
    return <LoadingPermissionView onClose={onClose} />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet
    return (
      <PermissionDenied
        onClose={onClose}
        onRequestPermission={() => void requestPermission()}
        onOpenSettings={handleOpenSettings}
      />
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header
        title={t('join_room.scanner.title')}
        showBackButton
        onBackPress={onClose}
      />
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      >
        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        </View>
      </CameraView>

      <View style={styles.instructionContainer}>
        <Text style={styles.instructionText}>
          {t('join_room.scanner.instruction')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: COLORS.buttonPrimaryColor,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  instructionContainer: {
    padding: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  instructionText: {
    fontSize: 16,
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
  },
});
