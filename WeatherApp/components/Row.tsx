import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Weather } from '../types/weatherTypes';

type Props = {
  item: Weather;
};

export default function Row({ item }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Text style={styles.title}>{Math.round(item.temp)} °C</Text>
        <Text style={styles.meta}>
          {item.description} • feels like {Math.round(item.feelsLike)} °C
        </Text>
        <Text style={styles.details}>
          Humidity: {item.humidity} % • Wind: {item.wind} m/s
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 8,
    margin: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  meta: {
    color: '#444',
    marginTop: 4,
    marginBottom: 6,
  },
  details: {
    color: '#333',
  },
});
