import { useRouter } from 'expo-router';
import { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  Pressable,
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CloseIcon from '@/shared/assets/icons/close.svg';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { TutorialCard } from '@/shared/components/TutorialCard';
import { COLORS } from '@/shared/constants/theme';
import { useGetSession } from '@/shared/hooks/useGetSession';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const tutorialSteps = [
  {
    title: 'Comment jouer ?',
    description:
      "Killer Party est un jeu d'assassinat en temps réel. Vous recevez une cible secrète et une mission à accomplir pour l'éliminer.",
    emoji: '🎮',
  },
  {
    title: 'Votre cible secrète',
    description:
      "Au début du jeu, vous recevez le nom d'un joueur à éliminer. Gardez cette information secrète ! Personne ne doit savoir qui vous ciblez.",
    emoji: '🎯',
  },
  {
    title: 'Les missions',
    description:
      "Pour éliminer votre cible, vous devez la faire accomplir une mission spécifique (ex : faire un high-five, dire un mot précis). Votre cible ne doit pas se rendre compte que c'est une mission !",
    emoji: '📝',
  },
  {
    title: 'Élimination discrète',
    description:
      "Une fois que votre cible a accompli la mission sans s'en apercevoir, validez l'élimination dans l'app. Si votre cible accepte, vous héritez de sa cible et d'une nouvelle mission.",
    emoji: '🕵️',
  },
  {
    title: 'Soyez vigilant',
    description:
      "Pendant que vous chassez, quelqu'un vous chasse aussi ! Restez attentif et méfiez-vous des comportements suspects de vos amis.",
    emoji: '👀',
  },
  {
    title: 'La victoire',
    description:
      "Le dernier joueur en vie remporte la partie ! Soyez stratégique, discret et rapide pour l'emporter.",
    emoji: '👑',
  },
];

export function HowToPlay() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const session = useGetSession();
  const isLoggedIn = !!session?.data?.name;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentIndex(index);
  };

  const goToNext = () => {
    if (currentIndex < tutorialSteps.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      // If user is logged in, go back to home instead of continuing onboarding
      if (isLoggedIn) {
        router.back();
      } else {
        router.push('/onboarding/game-modes');
      }
    }
  };

  const renderItem = ({ item }: { item: (typeof tutorialSteps)[0] }) => (
    <View style={styles.slideContainer}>
      <View style={styles.emojiContainer}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <TutorialCard
        title={item.title}
        description={item.description}
        cardStyle={styles.card}
      />
    </View>
  );

  return (
    <View style={styles.content}>
      <Header
        title="Comment jouer ?"
        showBackButton
        rightAction={
          !isLoggedIn
            ? {
                icon: CloseIcon,
                onPress: () => router.push('/onboarding/game-modes'),
              }
            : {
                icon: CloseIcon,
                onPress: () => router.push('/'),
              }
        }
      />

      <View style={styles.view}>
        <FlatList
          ref={flatListRef}
          data={tutorialSteps}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToAlignment="center"
          bounces={false}
        />

        {/* Page indicators */}
        <View style={styles.indicatorContainer}>
          {tutorialSteps.map((_, index) => (
            <Pressable
              key={index}
              onPress={() => {
                flatListRef.current?.scrollToIndex({ index, animated: true });
                setCurrentIndex(index);
              }}
            >
              <View
                style={[
                  styles.indicator,
                  index === currentIndex && styles.indicatorActive,
                ]}
              />
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
        <Button
          color="primary"
          onPress={goToNext}
          text={
            currentIndex === tutorialSteps.length - 1
              ? isLoggedIn
                ? 'Terminé'
                : "C'est parti !"
              : 'Suivant'
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    backgroundColor: COLORS.primaryBackgroundColor,
  },
  view: {
    flex: 1,
  },
  slideContainer: {
    width: SCREEN_WIDTH,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiContainer: {
    marginBottom: 30,
  },
  emoji: {
    fontSize: 80,
    textAlign: 'center',
  },
  card: {
    width: SCREEN_WIDTH - 40,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 20,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.inputBorderColor,
  },
  indicatorActive: {
    backgroundColor: COLORS.buttonPrimaryColor,
    width: 24,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    backgroundColor: COLORS.primaryBackgroundColor,
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorderColor,
    gap: 12,
  },
});
