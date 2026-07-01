import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import DebugTabNavigator from './DebugTabNavigator';

export default function Splash() {
  const fadeOpacity = useSharedValue(0);

  useEffect(() => {
    fadeOpacity.set(() =>
      withTiming(1, {
        duration: 1200,
        easing: Easing.inOut(Easing.cubic),
      }),
    )
    fadeOpacity.set(() =>
      withTiming(1, {
        duration: 1200,
        easing: Easing.in(Easing.cubic),
      }),
    )
  }, []);

  const notWorkingOutput = [0, 0, 1, 1];
  const workingOutput = [0.1, 0.1, 1, 1];

  const appAnimation = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: interpolate(fadeOpacity.get(), [0, 1], [1.1, 1], 'clamp'),
        },
      ],
      opacity: interpolate(
        fadeOpacity.get(),
        [0, 0.1, 0.2, 1],
        notWorkingOutput, //notWorkingOutput, workingOutput
        'clamp',
      ),
    }
  })

  return (
    <View style={styles.backgroundContainer}>
      <Animated.View style={[{ flex: 1 }, appAnimation]}>
        <DebugTabNavigator />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    // borderRadius: 12,
    // overflow: 'hidden',
    // position: 'relative',
  },
});
