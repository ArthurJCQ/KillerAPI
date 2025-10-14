import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/**
 * Hook that prevents Android hardware back button from navigating away
 * Useful for screens where users shouldn't be able to go back (like game rooms)
 */
export function usePreventBackAndroid() {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );

    return () => backHandler.remove();
  }, []);
}
