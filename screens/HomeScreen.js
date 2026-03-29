import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HabitContext } from '../context/HabitContext';

const HomeScreen = ({ navigation }) => {
  const { 
    habits, 
    toggleHabitCompletion, 
    isHabitCompleted, 
    getStreakDays,
    getCompletionRate,
    deleteHabit
  } = useContext(HabitContext);

  const today = new Date();

  const handleDeleteHabit = (habitId, habitName) => {
    Alert.alert(
      '删除习惯',
      `确定要删除习惯"${habitName}"吗？`,
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            deleteHabit(habitId);
          },
        },
      ],
      { cancelable: true }
    );
  };

  const renderHabitItem = ({ item }) => {
    const completed = isHabitCompleted(item.id, today);
    const streakDays = getStreakDays(item.id);
    const completionRate = getCompletionRate(item.id);

    return (
      <View style={styles.habitItem}>
        <TouchableOpacity 
          style={styles.habitInfoContainer}
          onPress={() => navigation.navigate('HabitDetail', { habitId: item.id })} 
        >
          <View style={styles.habitInfo}>
            <Text style={styles.habitName}>{item.name}</Text>
            <Text style={styles.habitFrequency}>{item.frequency === 'daily' ? '每日' : '每周'}习惯</Text>
            <View style={styles.habitStats}>
              <Text style={styles.statText}>连续 {streakDays} 天</Text>
              <Text style={styles.statText}>完成率 {completionRate}%</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.habitActions}>
          <TouchableOpacity 
            style={[styles.checkButton, completed && styles.checkButtonCompleted]} 
            onPress={() => toggleHabitCompletion(item.id, today)}
          >
            {completed && <Ionicons name="checkmark" size={24} color="white" />}
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.deleteButton} 
            onPress={() => handleDeleteHabit(item.id, item.name)}
          >
            <Ionicons name="trash-outline" size={20} color="#f44336" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>我的习惯</Text>
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => navigation.navigate('CreateHabit')}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>
      
      {habits.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>还没有创建习惯</Text>
          <Text style={styles.emptySubtext}>点击右上角的 + 按钮开始创建</Text>
        </View>
      ) : (
        <FlatList
          data={habits}
          renderItem={renderHabitItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#4CAF50',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
  },
  habitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  habitInfoContainer: {
    flex: 1,
  },
  habitInfo: {
    flex: 1,
  },
  habitActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  deleteButton: {
    padding: 8,
  },
  habitName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  habitFrequency: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  habitStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statText: {
    fontSize: 12,
    color: '#888',
  },
  checkButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkButtonCompleted: {
    backgroundColor: '#4CAF50',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#666',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
  },
});

export default HomeScreen;