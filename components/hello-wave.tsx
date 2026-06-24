import { Text, StyleSheet } from 'react-native';

export function HelloWave() {
  return (
    <Text style={styles.emoji}>
      👋
    </Text>
  );
}

const styles = StyleSheet.create({
  emoji: {
    fontSize: 28,
    lineHeight: 32,
    marginTop: -6,
  },
});