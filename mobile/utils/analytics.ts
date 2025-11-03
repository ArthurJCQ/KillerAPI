import { Mixpanel } from 'mixpanel-react-native';

const trackAutomaticEvents = false; //disable legacy mobile autotrack
const useNative = false; //disable Native Mode, use Javascript Mode

const PROJECT_TOKEN = process.env.EXPO_PUBLIC_MIXPANEL_TOKEN;

export const trackEvent = new Mixpanel(
  PROJECT_TOKEN,
  trackAutomaticEvents,
  useNative,
);
