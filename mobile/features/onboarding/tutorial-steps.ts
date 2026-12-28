import { type ImageSource } from 'expo-image';

import { m } from '@/paraglide/messages';

export interface TutorialStep {
  title: () => string;
  description: () => string;
  image: ImageSource;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: m.onboarding_how_to_play_steps_multiplayer_title,
    description: m.onboarding_how_to_play_steps_multiplayer_description,
    image: require('./images/how-to-play.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_target_and_mission_title,
    description: m.onboarding_how_to_play_steps_target_and_mission_description,
    image: require('./images/target.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_missions_title,
    description: m.onboarding_how_to_play_steps_missions_description,
    image: require('./images/missions.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_eliminate_target_title,
    description: m.onboarding_how_to_play_steps_eliminate_target_description,
    image: require('./images/mission.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_elimination_title,
    description: m.onboarding_how_to_play_steps_elimination_description,
    image: require('./images/elimination.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_be_vigilant_title,
    description: m.onboarding_how_to_play_steps_be_vigilant_description,
    image: require('./images/counter-elimination.png'),
  },
  {
    title: m.onboarding_how_to_play_steps_victory_title,
    description: m.onboarding_how_to_play_steps_victory_description,
    image: require('./images/winner.png'),
  },
];
