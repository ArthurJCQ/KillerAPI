import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/shared/components/avatar';

interface PlayerAvatarProps {
  blurred: boolean;
  avatarId: string;
}

export function PlayerAvatar({ blurred, avatarId }: PlayerAvatarProps) {
  if (!blurred) {
    return <Avatar avatarId={avatarId} size={70} />;
  }

  return (
    <View style={styles.blurredAvatarContainer}>
      <Avatar avatarId={avatarId} size={70} />
      <BlurView intensity={20} tint="dark" style={styles.avatarBlurOverlay} />
    </View>
  );
}

const styles = StyleSheet.create({
  blurredAvatarContainer: {
    position: 'relative',
    borderRadius: 30,
    overflow: 'hidden',
  },
  avatarBlurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
});
