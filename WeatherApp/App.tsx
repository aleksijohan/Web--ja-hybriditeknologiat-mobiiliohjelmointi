import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import Row from './components/Row';
import Search from './components/Search';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const { weather, query, setQuery, loading, error } = useWeather('Oulu');

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Search value={query} onSearch={setQuery} />
      {query ? <Text style={styles.resultsText}>Results for: {query}</Text> : null}

      {query.trim() === '' ? (
        <View style={styles.centered}>
          <Text>Type to search for a city.</Text>
        </View>
      ) : loading ? (
        <View style={styles.centered}>
          <ActivityIndicator />
          <Text>Loading weather...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.error}>Error: {error}</Text>
        </View>
      ) : weather ? (
        <>
          <Header title={`${weather.name}, ${weather.country ?? ''}`} />
          <Row item={weather} />
          <Text style={styles.credit}>Weather data by OpenWeatherMap</Text>
        </>
      ) : (
        <View style={styles.centered}>
          <Text>No city found.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  resultsText: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: '#222',
    fontWeight: '600',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  error: { color: 'crimson' },
  credit: {
    textAlign: 'center',
    padding: 8,
    color: '#444',
  },
});