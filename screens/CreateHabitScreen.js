import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HabitContext } from '../context/HabitContext';

const CreateHabitScreen = ({ navigation }) => {
  const { createHabit } = useContext(HabitContext);
  const [name, setName] = useState('');
  const [frequency, setFrequency] = useState('daily'); // 'daily' or 'weekly'
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState('08:00');

  const handleCreateHabit = () => {
    if (!name.trim()) {
      Alert.alert('提示', '请输入习惯名称');
      return;
    }

    const newHabit = {
      name: name.trim(),
      frequency,
      reminderEnabled,
      reminderTime,
    };

    createHabit(newHabit);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formItem}>
        <Text style={styles.label}>习惯名称</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="例如：每日阅读、晨跑"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.formItem}>
        <Text style={styles.label}>频率</Text>
        <View style={styles.frequencyOptions}>
          <TouchableOpacity
            style={[styles.frequencyOption, frequency === 'daily' && styles.frequencyOptionSelected]}
            onPress={() => setFrequency('daily')}
          >
            <Text style={[styles.frequencyText, frequency === 'daily' && styles.frequencyTextSelected]}>
              每日
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.frequencyOption, frequency === 'weekly' && styles.frequencyOptionSelected]}
            onPress={() => setFrequency('weekly')}
          >
            <Text style={[styles.frequencyText, frequency === 'weekly' && styles.frequencyTextSelected]}>
              每周
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.formItem}>
        <View style={styles.reminderHeader}>
          <Text style={styles.label}>提醒</Text>
          <Switch
            value={reminderEnabled}
            onValueChange={setReminderEnabled}
            trackColor={{ false: '#ccc', true: '#4CAF50' }}
            thumbColor="white"
          />
        </View>
        {reminderEnabled && (
          <View style={styles.reminderTimeContainer}>
            <Text style={styles.label}>提醒时间</Text>
            <TouchableOpacity style={styles.timePickerButton}>
              <Text style={styles.timeText}>{reminderTime}</Text>
              <Ionicons name="time-outline" size={20} color="#4CAF50" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.createButton} onPress={handleCreateHabit}>
        <Text style={styles.createButtonText}>创建习惯</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  formItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  frequencyOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  frequencyOption: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
  },
  frequencyOptionSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  frequencyText: {
    fontSize: 16,
    color: '#333',
  },
  frequencyTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reminderTimeContainer: {
    marginTop: 16,
  },
  timePickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
  },
  timeText: {
    fontSize: 16,
  },
  createButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  createButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CreateHabitScreen;