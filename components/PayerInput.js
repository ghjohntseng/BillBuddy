import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function PayerInput({ payer, setPayer, existingPayers = [] }) {
  const [query, setQuery] = useState('');

  const filtered = existingPayers?.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (name) => {
    setPayer(name);
    setQuery(name);
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        value={query}
        placeholder="e.g. John"
        onChangeText={(text) => {
          setQuery(text);
          setPayer(text); // 设置当前输入值为 payer
        }}
      />
      {query.length > 0 && filtered.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.suggestion}
              onPress={() => handleSelect(item)}
            >
              <Text>{item}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 5,
    marginBottom: 5,
  },
  suggestion: {
    padding: 8,
    backgroundColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
});