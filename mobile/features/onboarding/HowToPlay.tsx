import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/theme';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { Button } from '@/shared/components/Button';
import { Header } from '@/shared/components/Header';
import { TutorialCard } from '@/shared/components/TutorialCard';
import { useGetSession } from '@/shared/hooks/useGetSession';
import { trackEvent } from '@/utils/analytics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const tutorialSteps = [
  {
    title: 'Jeu multi-joueurs',
    description:
      'Killerparty est un jeu social multi-joueurs. Vous jouez une partie en temps réel avec vos amis.',
    image: require('./images/how-to-play.png'),
  },
  {
    title: 'Cible et mission',
    description:
      "Au début d'une partie, vous recevrez le nom d'un autre joueur ainsi qu'une mission. Gardez ces informations secrètes !",
    image: require('./images/target.png'),
  },
  {
    title: 'Les missions',
    description:
      'Selon le mode de jeu choisi, les missions seront créées par le maître de jeu ou par les joueurs.\n Elles seront ensuite distribuées aléatoirement entre les joueurs.',
    image: require('./images/missions.png'),
  },
  {
    title: 'Eliminer votre cible',
    description:
      "Pour éliminer votre cible, vous devez lui faire accomplir la mission qui vous a été assignée (ex : faire un high-five...). Votre cible ne doit pas se rendre compte que c'est une mission !",
    image: require('./images/mission.png'),
  },
  {
    title: 'Élimination',
    description:
      "Une fois que votre cible a accompli la mission sans s'en apercevoir, validez l'élimination.\n Vous hériterez de sa cible et de sa mission !",
    image: require('./images/elimination.png'),
  },
  {
    title: 'Soyez vigilant',
    description:
      "Pendant que vous chassez, quelqu'un vous chasse aussi ! Restez attentif et méfiez-vous des comportements suspects de vos amis.",
    image: require('./images/counter-elimination.png'),
  },
  {
    title: 'La victoire',
    description:
      'Le dernier joueur en vie remporte la partie ! Un nombre de point sera également attribué à chaque joueur en fonction de sa performance.',
    image: require('./images/winner.png'),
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

  const goToPrevious = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex - 1,
        animated: true,
      });
    } else {
      router.back();
    }
  };

  const goToNext = () => {
    if (currentIndex < tutorialSteps.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      trackEvent.track('Onboarding Completed');
      // If user is logged in, go back to home instead of continuing onboarding
      if (isLoggedIn) {
        router.back();
      } else {
        router.push('/onboarding/choose-avatar');
      }
    }
  };

  const handleClose = () => {
    trackEvent.track('Onboarding Closed');

    if (isLoggedIn) {
      router.back();
    } else {
      router.push('/onboarding/choose-avatar');
    }
  };

  const renderItem = ({ item }: { item: (typeof tutorialSteps)[0] }) => (
    <View style={styles.slideContainer}>
      <View style={styles.emojiContainer}>
        <Image source={item.image} style={styles.image} />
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
        onBackPress={goToPrevious}
        rightAction={{
          icon: CloseIcon,
          onPress: handleClose,
        }}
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
                  index <= currentIndex && {
                    backgroundColor: COLORS.greenColor,
                  },
                ]}
              />
            </Pressable>
          ))}
        </View>
      </View>

      <View
        style={[styles.buttonContainer, { marginBottom: insets.bottom + 10 }]}
      >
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
  image: {
    height: 300,
    width: 300,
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
    backgroundColor: COLORS.greenColor,
    width: 24,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 0,
    gap: 12,
  },
});
