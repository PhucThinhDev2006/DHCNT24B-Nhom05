import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ThoiQuen</Text>
          <Text style={styles.subtitle}>Theo dõi thói quen mỗi ngày · ĐT14</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#14532d',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#475569',
  },
});
