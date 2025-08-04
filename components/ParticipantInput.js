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
  const [tempSelected, setTempSelected] = useState(participants || []);

  const toggleParticipant = (name) => {
    if (tempSelected.includes(name)) {
      setTempSelected(tempSelected.filter((n) => n !== name));
    } else {
      setTempSelected([...tempSelected, name]);
    }
  };

  return (
    <View style={{ marginBottom: 10 }}>
      <TouchableOpacity
        style={styles.selector}
        onPress={() => {
          setTempSelected(participants); // reset temp state on open
          setModalVisible(true);
        }}
      >
        <Text style={styles.selectorText}>
          {participants.length > 0 ? participants.join(', ') : 'Select participants'}
        </Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Participants</Text>
            <TouchableOpacity
              onPress={() => {
                setParticipants(tempSelected);
                setModalVisible(false);
              }}
            >
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={allMembers}
            keyExtractor={(item) => item}
            renderItem={({ item }) => {
              const selected = tempSelected.includes(item);
              return (
                <TouchableOpacity
                  style={styles.item}
                  onPress={() => toggleParticipant(item)}
                >
                  <Text style={[styles.itemText, selected && { fontWeight: 'bold', color: 'green' }]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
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
    paddingTop: 50,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  doneText: {
    fontSize: 16,
    color: 'blue',
    padding: 5,
  },
  item: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    fontSize: 16,
  },
});