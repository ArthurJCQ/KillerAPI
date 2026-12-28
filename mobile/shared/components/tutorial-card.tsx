import { Image, type ImageSource } from 'expo-image';
import { type ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { COLORS } from '@/constants/theme';

interface TutorialCardProps {
  title?: string;
  description: string | ReactNode;
  image?: ImageSource;
  children?: ReactNode;
  cardStyle?: StyleProp<ViewStyle>;
}

export function TutorialCard({
  title,
  description,
  image,
  children,
  cardStyle,
}: TutorialCardProps) {
  return (
    <View style={[styles.card, cardStyle]}>
      {image && (
        <Image source={image} style={styles.image} contentFit="contain" />
      )}

      {title && <Text style={styles.title}>{title}</Text>}
      {typeof description === 'string' ? (
        <Text style={styles.description}>{description}</Text>
      ) : (
        description
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.secondaryBackgroundColor,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    textAlign: 'center',
    lineHeight: 24,
  },
});
