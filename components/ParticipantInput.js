import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
} from 'react-native';

export default function ParticipantInput({ participants, setParticipants, allMembers = [] }) {
  const [modalVisible, setModalVisible] = useState(false);

  const toggleSelection = (name) => {
    if (participants.includes(name)) {
      setParticipants(participants.filter((p) => p !== name));
    } else {
      setParticipants([...participants, name]);
    }
  };

  return (
    <View style={{ marginBottom: 10 }}>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.selectorText}>
          {participants.length > 0 ? participants.join(', ') : 'Select participants'}
        </Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Select Participants</Text>
          <FlatList
            data={allMembers}
            keyExtractor={(item) => item}
            renderItem={({ item }) => {
              const selected = participants.includes(item);
              return (
                <TouchableOpacity
                  style={[styles.item, selected && styles.selectedItem]}
                  onPress={() => toggleSelection(item)}
                >
                  <Text style={[styles.itemText, selected && styles.selectedText]}>
                    {selected ? '✓ ' : ''}{item}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={styles.doneBtn}
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  selector: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#f5f5f5',
  },
  selectorText: {
    color: '#000',
  },
  modalContainer: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  item: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  selectedItem: {
    backgroundColor: '#d3f4ff',
  },
  itemText: {
    fontSize: 16,
  },
  selectedText: {
    fontWeight: 'bold',
  },
  doneBtn: {
    marginTop: 20,
    alignItems: 'center',
  },
  doneText: {
    color: '#007AFF',
    fontSize: 16,
  },
});