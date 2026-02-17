import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, StyleSheet, Text, View, Image } from 'react-native';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';

export default function App() {
  const { weather, query, setQuery, loading, error } = useWeather()

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Please, feel free to check the weather of a city</Text>
      <SearchBar value={query} onChange={setQuery} />
      {loading && <ActivityIndicator size='large' style={{ marginTop: 20 }} />}
      {error !== null && <Text style={styles.error}>{error.message}</Text> }

      {weather && (
        <View style={styles.weatherInfo}>
          <Text style={styles.cityText}>{weather.name}</Text>
          <Text style={styles.body}>{weather.main.temp} °C</Text>
          <Text style={styles.desc}>
            {weather.weather[0].main} ({weather.weather[0].description})
          </Text>
          <Image style={styles.icon}
            source={{ uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png` }} />
          <Text style={styles.body}>Humidity: {weather.main.humidity} %</Text>
          <Text style={styles.body}>Wind speed: {weather.wind.speed} m/s</Text>
        </View>
      )}
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    backgroundColor: '#f2f2f2'
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 20
  },
  error: {
    marginTop: 15,
    color: '#7a7a7a',
    fontSize: 16,
    textAlign: 'center'
  },
  weatherInfo: {
    marginTop: 20,
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'white',
    alignItems: 'center'
  },
  cityText: {
    fontSize: 24,
    fontWeight: '700'
  },
  body: {
    fontSize: 32,
    fontWeight: '700',
    marginVertical: 10
  },
  desc: {
    fontSize: 18,
    marginBottom: 10
  },
  icon: {
    width: 100,
    height: 100
  }
});
