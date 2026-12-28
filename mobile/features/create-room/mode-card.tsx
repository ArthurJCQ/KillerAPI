import { Image, type ImageSource } from 'expo-image';
import { Text, TouchableOpacity, View } from 'react-native';

import { styles } from './create-room.styles';

interface ModeCardProps {
  selected: boolean;
  image: ImageSource;
  title: string;
  description: string;
  advantage: string;
  onPress: () => void;
}

export function ModeCard({
  selected,
  image,
  title,
  description,
  advantage,
  onPress,
}: ModeCardProps) {
  return (
    <TouchableOpacity
      style={[styles.modeCard, selected && styles.modeCardSelected]}
      onPress={onPress}
    >
      <Image source={image} style={styles.image} />
      <View style={styles.modeCardHeader}>
        <View
          style={[styles.radioButton, selected && styles.radioButtonSelected]}
        >
          {selected && <View style={styles.radioButtonInner} />}
        </View>
        <Text
          style={[
            styles.modeCardTitle,
            selected && styles.modeCardTitleSelected,
          ]}
        >
          {title}
        </Text>
      </View>
      <Text
        style={[
          styles.modeCardDescription,
          selected && styles.modeCardDescriptionSelected,
        ]}
      >
        {description}
      </Text>
      <View style={styles.prosList}>
        <Text style={styles.prosItem}>{advantage}</Text>
      </View>
    </TouchableOpacity>
  );
}
