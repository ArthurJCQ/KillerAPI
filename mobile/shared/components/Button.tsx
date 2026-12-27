import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { type SVGProps, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  type StyleProp,
  Text,
  type ViewStyle,
} from 'react-native';

import { HIT_SLOP } from '@/constants/touch';

import { GRADIENT_COLORS } from './button.gradients';
import { styles } from './button.styles';

interface ButtonProps {
  testID?: string;
  onPress: () => void | Promise<void>;
  color: 'primary' | 'secondary' | 'destructive' | 'success';
  text?: string;
  disabled?: boolean;
  customStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  IconComponent?: React.ComponentType<SVGProps<SVGElement>>;
  size?: 'default' | 'small';
}

const GRADIENT_START = { x: 0, y: 0 };
const GRADIENT_END = { x: 1, y: 1 };

export function Button({
  testID,
  onPress,
  color,
  text,
  disabled,
  customStyle,
  isLoading = false,
  IconComponent,
  size = 'default',
}: ButtonProps) {
  const [scaleAnim] = useState(() => new Animated.Value(1));
  const [glowAnim] = useState(() => new Animated.Value(0));

  const handlePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

    Animated.timing(glowAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: false,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

    Animated.timing(glowAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  };

  const shadowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.2],
  });

  const shadowRadius = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [8, 4],
  });

  const gradientColors = GRADIENT_COLORS[color].normal;
  const scaleStyle = { transform: [{ scale: scaleAnim }] };
  const glowStyle = { shadowOpacity, shadowRadius };
  const isSmall = size === 'small';

  return (
    <Animated.View style={[scaleStyle, customStyle]}>
      <Animated.View
        style={[
          styles.shadowContainer,
          isSmall && styles.shadowContainerSmall,
          glowStyle,
        ]}
      >
        <LinearGradient
          colors={gradientColors}
          start={GRADIENT_START}
          end={GRADIENT_END}
          style={[
            styles.gradient,
            isSmall && styles.gradientSmall,
            (disabled || isLoading) && styles.disabled,
          ]}
        >
          <Pressable
            testID={testID}
            style={styles.button}
            onPress={onPress}
            disabled={disabled || isLoading}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            hitSlop={HIT_SLOP}
            pressRetentionOffset={HIT_SLOP}
          >
            <Animated.View style={styles.buttonContent}>
              {IconComponent && (
                <IconComponent
                  height={isSmall ? 16 : 20}
                  width={isSmall ? 16 : 20}
                  color="#ffffff"
                />
              )}
              {isLoading && <ActivityIndicator size={8} color="#ffffff" />}
              {text && (
                <Text style={[styles.text, isSmall && styles.textSmall]}>
                  {text}
                </Text>
              )}
            </Animated.View>
          </Pressable>
        </LinearGradient>
      </Animated.View>
    </Animated.View>
  );
}
