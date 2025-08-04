// screens/PeopleScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  Button,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PeopleScreen() {
  const [members, setMembers] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('@allMembers').then((data) => {
      if (data) setMembers(JSON.parse(data));
    });
  }, []);

  const saveMembers = async (updated) => {
    setMembers(updated);
    await AsyncStorage.setItem('@allMembers', JSON.stringify(updated));
  };

  const handleAdd = () => {
    const name = input.trim();
    if (name && !members.includes(name)) {
      saveMembers([...members, name]);
      setInput('');
    }
  };

  const handleRemove = (name) => {
    const filtered = members.filter((m) => m !== name);
    saveMembers(filtered);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>👥 Manage Members</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add new member"
          placeholderTextColor="#888"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity onPress={handleAdd} style={styles.addBtn}>
          <Text style={styles.addText}>➕</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={members}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => handleRemove(item)}>
            <Text style={styles.name}>{item}</Text>
            <Text style={styles.delete}>✕</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: 'black',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    color: 'black',
    marginRight: 8,
  },
  addBtn: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 5,
  },
  addText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  name: { color: 'black', fontSize: 16 },
  delete: { color: 'red', fontSize: 16 },
});
