import { useRouter } from 'expo-router';
import { useState, useRef } from 'react';
import {
  View,
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { useTranslation } from '@/locales/translate';
import CloseIcon from '@/shared/assets/icons/close.svg';
import { Header } from '@/shared/components/header';
import { useGetSession } from '@/shared/hooks/use-get-session';
import { trackEvent } from '@/utils/analytics';

import { SCREEN_WIDTH, styles } from './how-to-play.styles';
import { TutorialActions } from './tutorial-actions';
import { TutorialIndicators } from './tutorial-indicators';
import { TutorialSlide } from './tutorial-slide';
import { TUTORIAL_STEPS, type TutorialStep } from './tutorial-steps';

interface TutorialListItem {
  item: TutorialStep;
}

export function HowToPlay() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const session = useGetSession();
  const isLoggedIn = Boolean(session?.data?.name);
  const { t } = useTranslation();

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
    if (currentIndex < TUTORIAL_STEPS.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      trackEvent.track('Onboarding Completed');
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

  const renderItem = ({ item }: TutorialListItem) => (
    <TutorialSlide step={item} />
  );

  const selectStep = (index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setCurrentIndex(index);
  };

  const closeAction = {
    icon: CloseIcon,
    onPress: handleClose,
    testID: 'close-icon',
  };

  return (
    <View style={styles.content}>
      <Header
        title={t('onboarding.how_to_play.title')}
        showBackButton
        onBackPress={goToPrevious}
        rightAction={closeAction}
      />

      <View style={styles.view}>
        <FlatList
          ref={flatListRef}
          data={TUTORIAL_STEPS}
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

        <TutorialIndicators currentIndex={currentIndex} onSelect={selectStep} />
      </View>

      <TutorialActions
        isLastStep={currentIndex === TUTORIAL_STEPS.length - 1}
        isLoggedIn={isLoggedIn}
        onNext={goToNext}
        onSkip={skipTutorial}
      />
    </View>
  );
}
