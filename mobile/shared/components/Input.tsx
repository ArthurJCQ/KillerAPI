import { impactAsync, ImpactFeedbackStyle } from 'expo-haptics';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  TextInput,
  StyleSheet,
  Pressable,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
} from 'react-native';

import { COLORS } from '@/shared/constants/theme';

interface Props {
  value: string;
  setValue: (value: string) => void;
  label: string;
  innerRef?: React.RefObject<TextInput | null>;
  autoFocus?: boolean;
  customStyle?: StyleProp<ViewStyle>;
}

export function Input({
  value,
  setValue,
  label,
  innerRef,
  autoFocus = true,
  customStyle,
}: Props) {
  const focusAnim = useMemo(() => new Animated.Value(0), []);
  const [isFocused, setFocused] = useState(false);
  const textInputRef = useRef<TextInput>(null);

  const refToUse = innerRef || textInputRef;

  useEffect(() => {
    if (autoFocus) {
      refToUse.current?.focus();
    }
  }, [autoFocus, refToUse]);

  const handleFocus = () => {
    impactAsync(ImpactFeedbackStyle.Light);
    setFocused(true);

    // Ensure the input is focused with a slight delay to make sure the animation has started
    setTimeout(() => {
      refToUse.current?.focus();
    }, 100);
  };

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: isFocused || value ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [focusAnim, isFocused, value]);

  return (
    <Pressable style={[styles.content]} onPress={handleFocus}>
      <Animated.View
        style={[
          styles.labelContainer,
          {
            transform: [
              {
                translateY: focusAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 5],
                }),
              },
            ],
          },
        ]}
      >
        <Animated.Text
          style={[
            styles.label,
            {
              fontSize: focusAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [14, 12],
              }),
            },
            isFocused && { visibility: 'hidden' },
          ]}
        >
          {label}
        </Animated.Text>
      </Animated.View>
      <TextInput
        ref={refToUse}
        style={[
          styles.input,
          customStyle as StyleProp<TextStyle>,
          (isFocused || value) && {
            borderColor: COLORS.inputBorderColor,
            borderWidth: 0.5,
          },
        ]}
        onPressIn={() => impactAsync(ImpactFeedbackStyle.Light)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChangeText={setValue}
        value={value}
        enterKeyHint="done"
        keyboardAppearance="light"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    position: 'relative',
  },
  labelContainer: {
    left: 20,
    zIndex: 1,
    position: 'absolute',
  },
  label: {
    fontSize: 18,
    color: COLORS.textSecondaryColor,
    fontWeight: '300',
    opacity: 0.5,
    backgroundColor: 'transparent',
  },
  input: {
    color: COLORS.textPrimaryColor,
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 10,
    fontSize: 18,
    padding: 16,
  },
});
