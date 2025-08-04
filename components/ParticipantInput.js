import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ParticipantInput({ participants, setParticipants }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const name = input.trim();
    if (name && !participants.includes(name)) {
      setParticipants([...participants, name]);
      setInput('');
    }
  };

  const handleRemove = (nameToRemove) => {
    setParticipants(participants.filter((p) => p !== nameToRemove));
  };

  return (
    <View>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add participant"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity onPress={handleAdd}>
          <Text style={styles.addBtn}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={participants}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleRemove(item)}
            style={styles.tag}
          >
            <Text>{item} ✕</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.tagList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 5,
    marginRight: 8,
  },
  addBtn: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 6,
  },
});