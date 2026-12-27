import { useEffect } from 'react';
import { BackHandler } from 'react-native';

export function usePreventBackAndroid() {
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );

    return () => backHandler.remove();
  }, []);
}
