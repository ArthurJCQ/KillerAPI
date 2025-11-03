import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import { Button } from '@/shared/components/Button';
import { trackEvent } from '@/utils/analytics';

interface FooterActionsProps {
  roomId: string;
  isGameMastered: boolean;
}

export function FooterActions({ roomId, isGameMastered }: FooterActionsProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const getManageMissionsButtonText = () => {
    if (isGameMastered) {
      return 'Gérer les missions de la partie';
    }

    return 'Gérer mes missions';
  };

  return (
    <View style={[styles.bottomActions, { paddingBottom: insets.bottom + 10 }]}>
      <Button
        color="primary"
        onPress={() => {
          trackEvent.track('Manage Missions Clicked', {
            isGameMastered,
            from: 'pending_room',
          });
          router.push(`/room/${roomId}/pending/missions`);
        }}
        text={getManageMissionsButtonText()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bottomActions: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
  },
});
