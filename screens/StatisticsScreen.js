import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HabitContext } from '../context/HabitContext';

const StatisticsScreen = () => {
  const { habits, getStreakDays, getCompletionRate, completedHabits } = useContext(HabitContext);
  const [selectedHabit, setSelectedHabit] = useState(habits[0]?.id || null);

  // 计算总体统计数据
  const calculateOverallStats = () => {
    if (habits.length === 0) return { totalCompletionRate: 0, totalStreak: 0, totalCompletions: 0 };

    let totalCompletionRate = 0;
    let totalStreak = 0;
    let totalCompletions = 0;

    habits.forEach(habit => {
      totalCompletionRate += getCompletionRate(habit.id);
      totalStreak += getStreakDays(habit.id);
      const habitCompletions = completedHabits[habit.id] || {};
      totalCompletions += Object.values(habitCompletions).filter(Boolean).length;
    });

    return {
      totalCompletionRate: Math.round(totalCompletionRate / habits.length),
      totalStreak: totalStreak,
      totalCompletions: totalCompletions
    };
  };

  const overallStats = calculateOverallStats();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>统计分析</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* 总体统计 */}
        <View style={styles.overallStatsContainer}>
          <Text style={styles.sectionTitle}>总体统计</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{overallStats.totalCompletionRate}%</Text>
              <Text style={styles.statLabel}>平均完成率</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{overallStats.totalStreak}</Text>
              <Text style={styles.statLabel}>总连续天数</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{overallStats.totalCompletions}</Text>
              <Text style={styles.statLabel}>总完成次数</Text>
            </View>
          </View>
        </View>

        {/* 单个习惯统计 */}
        {habits.length > 0 && (
          <View style={styles.habitStatsContainer}>
            <Text style={styles.sectionTitle}>习惯详情</Text>
            
            {habits.map(habit => {
              const streakDays = getStreakDays(habit.id);
              const completionRate = getCompletionRate(habit.id);
              const habitCompletions = completedHabits[habit.id] || {};
              const completionCount = Object.values(habitCompletions).filter(Boolean).length;

              return (
                <View key={habit.id} style={styles.habitStatCard}>
                  <View style={styles.habitStatHeader}>
                    <Text style={styles.habitName}>{habit.name}</Text>
                    <TouchableOpacity 
                      style={styles.arrowButton}
                      onPress={() => setSelectedHabit(habit.id === selectedHabit ? null : habit.id)}
                    >
                      <Ionicons 
                        name={habit.id === selectedHabit ? "chevron-up" : "chevron-down"} 
                        size={20} 
                        color="#4CAF50" 
                      />
                    </TouchableOpacity>
                  </View>
                  
                  {habit.id === selectedHabit && (
                    <View style={styles.habitStatDetails}>
                      <View style={styles.habitStatRow}>
                        <Text style={styles.habitStatLabel}>连续天数：</Text>
                        <Text style={styles.habitStatValue}>{streakDays} 天</Text>
                      </View>
                      <View style={styles.habitStatRow}>
                        <Text style={styles.habitStatLabel}>完成率：</Text>
                        <Text style={styles.habitStatValue}>{completionRate}%</Text>
                      </View>
                      <View style={styles.habitStatRow}>
                        <Text style={styles.habitStatLabel}>完成次数：</Text>
                        <Text style={styles.habitStatValue}>{completionCount} 次</Text>
                      </View>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* 激励文字 */}
        <View style={styles.motivationContainer}>
          <Ionicons name="trophy-outline" size={48} color="#FFC107" />
          <Text style={styles.motivationText}>坚持就是胜利！</Text>
          <Text style={styles.motivationSubtext}>每一次完成都是向更好的自己迈进的一步</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  content: {
    flex: 1,
  },
  overallStatsContainer: {
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  habitStatsContainer: {
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  habitStatCard: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingVertical: 12,
  },
  habitStatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  habitName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  arrowButton: {
    padding: 4,
  },
  habitStatDetails: {
    marginTop: 12,
    paddingLeft: 8,
  },
  habitStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  habitStatLabel: {
    fontSize: 14,
    color: '#666',
  },
  habitStatValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  motivationContainer: {
    backgroundColor: 'white',
    padding: 24,
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  motivationText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#333',
  },
  motivationSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
});

export default StatisticsScreen;