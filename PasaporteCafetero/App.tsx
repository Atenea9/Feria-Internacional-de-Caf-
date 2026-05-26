import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { AppProvider } from './src/context/AppContext';

function Main() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pasaporte Cafetero</Text>
      <Text style={styles.subtitle}>Feria Internacional de Café del Tolima</Text>
      <Text style={styles.status}>✅ Pasaporte Cafetero listo</Text>
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0E8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B4226',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#4E342E',
    marginBottom: 32,
    textAlign: 'center',
  },
  status: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '600',
  },
});
