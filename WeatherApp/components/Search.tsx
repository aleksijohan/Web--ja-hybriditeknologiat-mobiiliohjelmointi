
import React from 'react';
import { View, TextInput, StyleSheet, Platform } from 'react-native';


type Props = {
  value: string;
  onSearch: (term: string) => void;
};

export default function Search({ value, onSearch }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search city (e.g. Oulu)"
        value={value}
        onChangeText={onSearch}
        style={styles.input}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
        paddingTop: Platform.OS === 'web' ? 8 : 60,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 8,
    marginRight: 8,
    height: 40,
  },
});
