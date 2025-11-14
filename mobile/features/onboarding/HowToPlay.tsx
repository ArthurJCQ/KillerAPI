import { useTranslation } from '@miskoune/translate';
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

export function HowToPlay() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const session = useGetSession();
  const isLoggedIn = !!session?.data?.name;
  const { t } = useTranslation();

  const tutorialSteps = [
    {
      title: t('onboarding.how_to_play.steps.multiplayer.title'),
      description: t('onboarding.how_to_play.steps.multiplayer.description'),
      image: require('./images/how-to-play.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.target_and_mission.title'),
      description: t(
        'onboarding.how_to_play.steps.target_and_mission.description',
      ),
      image: require('./images/target.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.missions.title'),
      description: t('onboarding.how_to_play.steps.missions.description'),
      image: require('./images/missions.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.eliminate_target.title'),
      description: t(
        'onboarding.how_to_play.steps.eliminate_target.description',
      ),
      image: require('./images/mission.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.elimination.title'),
      description: t('onboarding.how_to_play.steps.elimination.description'),
      image: require('./images/elimination.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.be_vigilant.title'),
      description: t('onboarding.how_to_play.steps.be_vigilant.description'),
      image: require('./images/counter-elimination.png'),
    },
    {
      title: t('onboarding.how_to_play.steps.victory.title'),
      description: t('onboarding.how_to_play.steps.victory.description'),
      image: require('./images/winner.png'),
    },
  ];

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

  const skipTutorial = () => {
    trackEvent.track('Onboarding Skipped');
    router.push('/onboarding/choose-avatar');
  };

  const handleClose = () => {
    trackEvent.track('Onboarding Closed');

    if (isLoggedIn) {
      router.back();
    } else {
      router.push('/');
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

  const getNextButtonText = () => {
    if (currentIndex === tutorialSteps.length - 1) {
      if (isLoggedIn) {
        return t('onboarding.how_to_play.done');
      }

      return t('onboarding.how_to_play.lets_go');
    }

    return t('onboarding.how_to_play.next');
  };

  return (
    <View style={styles.content}>
      <Header
        title={t('onboarding.how_to_play.title')}
        showBackButton
        onBackPress={goToPrevious}
        rightAction={{
          icon: CloseIcon,
          onPress: handleClose,
          testID: 'close-icon',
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
        <Button color="primary" onPress={goToNext} text={getNextButtonText()} />
        {!isLoggedIn && (
          <Button
            color="secondary"
            onPress={skipTutorial}
            text={t('onboarding.how_to_play.skip')}
          />
        )}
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
