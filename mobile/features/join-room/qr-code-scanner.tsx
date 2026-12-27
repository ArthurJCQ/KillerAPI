import {
  CameraView,
  useCameraPermissions,
  type BarcodeSettings,
} from 'expo-camera';
import { useState } from 'react';
import { Text, View, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTranslation } from '@/locales/translate';
import { Header } from '@/shared/components/header';

import { LoadingPermissionView } from './loading-permission-view';
import { PermissionDenied } from './permission-denied';
import { styles } from './qr-code-scanner.styles';

interface QRCodeScannerProps {
  onScanned: (roomCode: string) => void;
  onClose: () => void;
}

interface ScannedBarcode {
  data: string;
}

const BARCODE_SCANNER_SETTINGS: BarcodeSettings = { barcodeTypes: ['qr'] };

export function QRCodeScanner({ onScanned, onClose }: QRCodeScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const handleBarCodeScanned = ({ data }: ScannedBarcode) => {
    if (scanned) {
      return;
    }

    setScanned(true);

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
    return <LoadingPermissionView onClose={onClose} />;
  }

  if (!permission.granted) {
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
        barcodeScannerSettings={BARCODE_SCANNER_SETTINGS}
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
