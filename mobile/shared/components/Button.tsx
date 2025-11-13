import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { type SVGProps, useMemo } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';

interface Props {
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

// Gradient colors - dark graphite primary with blue secondary
const GRADIENT_COLORS = {
  primary: {
    normal: [
      'rgba(30, 30, 35, 0.7)',
      'rgba(40, 40, 45, 0.65)',
      'rgba(50, 50, 55, 0.6)',
    ] as const, // Dark graphite gradient
    pressed: [
      'rgba(45, 45, 50, 0.75)',
      'rgba(55, 55, 60, 0.7)',
      'rgba(65, 65, 70, 0.65)',
    ] as const, // Slightly lighter on press
  },
  secondary: {
    normal: [
      'rgba(30, 50, 80, 0.7)',
      'rgba(40, 65, 100, 0.65)',
      'rgba(50, 80, 120, 0.6)',
    ] as const, // Dark blue graphite gradient
    pressed: [
      'rgba(40, 65, 100, 0.75)',
      'rgba(50, 80, 120, 0.7)',
      'rgba(60, 95, 140, 0.65)',
    ] as const, // Slightly lighter on press
  },
  destructive: {
    normal: [
      'rgba(80, 20, 20, 0.7)',
      'rgba(70, 15, 15, 0.65)',
      'rgba(60, 10, 10, 0.6)',
    ] as const,
    pressed: [
      'rgba(90, 25, 25, 0.75)',
      'rgba(80, 20, 20, 0.7)',
      'rgba(70, 15, 15, 0.65)',
    ] as const,
  },
  success: {
    normal: [
      'rgba(20, 80, 20, 0.7)',
      'rgba(15, 70, 15, 0.65)',
      'rgba(10, 60, 10, 0.6)',
    ] as const,
    pressed: [
      'rgba(25, 90, 25, 0.75)',
      'rgba(20, 80, 20, 0.7)',
      'rgba(15, 70, 15, 0.65)',
    ] as const,
  },
} as const;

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
}: Props) {
  const scaleAnim = useMemo(() => new Animated.Value(1), []);
  const glowAnim = useMemo(() => new Animated.Value(0), []);

  const handlePressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Scale down animation
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

    // Glow effect
    Animated.timing(glowAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: false,
    }).start();
  };

  const handlePressOut = () => {
    // Scale back up animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();

    // Remove glow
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
  const isSmall = size === 'small';

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, customStyle]}>
      <Animated.View
        style={[
          styles.shadowContainer,
          isSmall && styles.shadowContainerSmall,
          { shadowOpacity, shadowRadius },
        ]}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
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
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            pressRetentionOffset={{ top: 10, bottom: 10, left: 10, right: 10 }}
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

const styles = StyleSheet.create({
  shadowContainer: {
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  shadowContainerSmall: {
    borderRadius: 10,
  },
  gradient: {
    borderRadius: 12,
    padding: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  gradientSmall: {
    borderRadius: 10,
    padding: 10,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  text: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '400',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  textSmall: {
    fontSize: 12,
    letterSpacing: 0.3,
  },
  disabled: {
    opacity: 0.5,
  },
});
