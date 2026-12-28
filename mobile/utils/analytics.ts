import { Mixpanel } from 'mixpanel-react-native';

const trackAutomaticEvents = false;
const useNative = false;

const PROJECT_TOKEN = process.env.EXPO_PUBLIC_MIXPANEL_TOKEN;

export const trackEvent = new Mixpanel(
  PROJECT_TOKEN,
  trackAutomaticEvents,
  useNative,
);
