import { useRef, type ReactNode } from 'react';
import { Animated, PanResponder, StyleSheet } from 'react-native';

// Swipe a row left past 120 to delete it.
export function SwipeRow({ children, onDelete }: { children: ReactNode; onDelete: () => void }) {
  const x = useRef(new Animated.Value(0)).current;

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10,
      onPanResponderMove: (_, g) => x.setValue(Math.min(0, g.dx)),
      onPanResponderRelease: (_, g) => {
        if (g.dx < -120) {
          onDelete();
        } else {
          Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <Animated.View style={[styles.row, { transform: [{ translateX: x }] }]} {...pan.panHandlers}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { width: '100%' },
});
