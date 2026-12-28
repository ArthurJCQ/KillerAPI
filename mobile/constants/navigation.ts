export const HEADERLESS_SCREEN_OPTIONS = {
  headerShown: false,
} as const;

export const FADE_SCREEN_OPTIONS = {
  headerShown: false,
  animation: 'fade',
  animationDuration: 100,
  gestureEnabled: false,
} as const;

export const MODAL_SCREEN_OPTIONS = {
  presentation: 'modal',
  animation: 'slide_from_bottom',
  gestureEnabled: true,
  gestureDirection: 'vertical',
} as const;
