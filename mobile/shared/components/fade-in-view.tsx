import { type PropsWithChildren, useEffect, useState } from 'react';
import { Animated } from 'react-native';

interface FadeInViewProps extends PropsWithChildren {
  style: Record<string, unknown>;
}

export function FadeInView({ style, children }: FadeInViewProps) {
  const [fadeAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View
      style={{
        ...style,
        opacity: fadeAnim,
      }}
    >
      {children}
    </Animated.View>
  );
}
