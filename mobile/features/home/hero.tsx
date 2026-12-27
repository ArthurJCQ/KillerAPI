import { Image } from 'expo-image';
import { Text, View, StyleSheet } from 'react-native';

import { COLORS } from '@/constants/theme';
import { m } from '@/paraglide/messages';

export function Hero() {
  return (
    <View style={styles.mainContent}>
      <View style={styles.header}>
        <Text style={styles.title}>{m.home_title()}</Text>
        <Text style={styles.subtitle}>{m.home_subtitle()}</Text>
        <Image source={require('./images/home.png')} style={styles.image} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContent: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: 300,
    height: 300,
  },
  title: {
    fontSize: 40,
    fontWeight: '700',
    color: COLORS.textPrimaryColor,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondaryColor,
    marginTop: 8,
    marginBottom: 20,
  },
});
