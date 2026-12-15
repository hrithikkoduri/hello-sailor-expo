import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, TextStyle, View } from 'react-native';
import { useFonts, Nunito_500Medium, Nunito_700Bold, Nunito_800ExtraBold } from '@expo-google-fonts/nunito';

const colors = {
  bg: '#fdf6ee',
  surface: '#ffffff',
  ink: '#3b2f2a',
  peach: '#f08a5d',
  shadow: '#966444',
};

export function tapLabel(count: number): string {
  return `Tapped ${count} ${count === 1 ? 'time' : 'times'}`;
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Nunito_500Medium,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });
  const [count, setCount] = useState(0);
  const bounce = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (count === 0) return;
    bounce.setValue(1.25);
    Animated.spring(bounce, {
      toValue: 1,
      friction: 4,
      tension: 180,
      useNativeDriver: true,
    }).start();
  }, [count, bounce]);

  // Wait for the font to settle (loaded or failed) so the screen never blanks.
  if (!fontsLoaded && !fontError) return null;

  // Nunito when it loaded; otherwise the system font at the same weight.
  const type = (family: string, weight: TextStyle['fontWeight']): TextStyle =>
    fontsLoaded
      ? { fontFamily: family }
      : { fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }), fontWeight: weight };

  return (
    <View style={styles.screen}>
      <Text style={[styles.heading, type('Nunito_800ExtraBold', '800')]}>Hello from Sailor</Text>
      <View style={styles.card}>
        <Animated.Text
          testID="tap-count"
          accessibilityLiveRegion="polite"
          style={[styles.count, type('Nunito_800ExtraBold', '800'), { transform: [{ scale: bounce }] }]}
        >
          {tapLabel(count)}
        </Animated.Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Tap me"
          onPress={() => setCount((c) => c + 1)}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={[styles.buttonText, type('Nunito_800ExtraBold', '800')]}>Tap me</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  heading: {
    fontSize: 36,
    color: colors.ink,
    marginBottom: 28,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    paddingVertical: 36,
    paddingHorizontal: 28,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  count: {
    fontSize: 26,
    color: colors.peach,
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.peach,
    borderRadius: 999,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
    shadowColor: colors.peach,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
  },
});
