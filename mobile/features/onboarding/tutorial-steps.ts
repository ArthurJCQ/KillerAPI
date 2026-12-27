import { type ImageSource } from 'expo-image';

import { type TranslationKey } from '@/locales';

export interface TutorialStep {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  image: ImageSource;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    titleKey: 'onboarding.how_to_play.steps.multiplayer.title',
    descriptionKey: 'onboarding.how_to_play.steps.multiplayer.description',
    image: require('./images/how-to-play.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.target_and_mission.title',
    descriptionKey:
      'onboarding.how_to_play.steps.target_and_mission.description',
    image: require('./images/target.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.missions.title',
    descriptionKey: 'onboarding.how_to_play.steps.missions.description',
    image: require('./images/missions.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.eliminate_target.title',
    descriptionKey: 'onboarding.how_to_play.steps.eliminate_target.description',
    image: require('./images/mission.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.elimination.title',
    descriptionKey: 'onboarding.how_to_play.steps.elimination.description',
    image: require('./images/elimination.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.be_vigilant.title',
    descriptionKey: 'onboarding.how_to_play.steps.be_vigilant.description',
    image: require('./images/counter-elimination.png'),
  },
  {
    titleKey: 'onboarding.how_to_play.steps.victory.title',
    descriptionKey: 'onboarding.how_to_play.steps.victory.description',
    image: require('./images/winner.png'),
  },
];
