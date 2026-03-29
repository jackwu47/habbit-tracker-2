import React, { useContext, useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { HabitContext } from '../context/HabitContext';

// 配置日历语言为中文
LocaleConfig.locales['zh'] = {
  monthNames: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
  monthNamesShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  dayNames: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  dayNamesShort: ['日', '一', '二', '三', '四', '五', '六'],
  today: '今天'
};
LocaleConfig.defaultLocale = 'zh';

const CalendarScreen = () => {
  const { habits, completedHabits } = useContext(HabitContext);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedHabit, setSelectedHabit] = useState(habits[0]?.id || null);

  // 生成日历标记（使用useMemo缓存结果）
  const markedDates = useMemo(() => {
    if (!selectedHabit) return {};

    const habitCompletions = completedHabits[selectedHabit] || {};
    const markedDates = {};
    const habit = habits.find(h => h.id === selectedHabit);
    
    if (habit) {
      // 计算从创建日期到今天的所有日期
      const startDate = new Date(habit.createdAt);
      const today = new Date();
      
      // 标记完成的日期和未完成的日期
      for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
        const dateString = d.toISOString().split('T')[0];
        const isCompleted = habitCompletions[dateString] || false;
        
        if (isCompleted) {
          markedDates[dateString] = {
            marked: true,
            dotColor: '#4CAF50',
            selected: dateString === selectedDate
          };
        } else {
          // 标记未完成的日期
          markedDates[dateString] = {
            marked: true,
            dotColor: '#f44336',
            selected: dateString === selectedDate
          };
        }
      }
    } else {
      // 标记完成的日期
      Object.keys(habitCompletions).forEach(date => {
        if (habitCompletions[date]) {
          markedDates[date] = {
            marked: true,
            dotColor: '#4CAF50',
            selected: date === selectedDate
          };
        }
      });
    }

    // 标记当前选中的日期
    if (selectedDate) {
      markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        selected: true,
        selectedColor: '#4CAF50'
      };
    }

    return markedDates;
  }, [selectedHabit, selectedDate, completedHabits, habits]);

  // 处理日期选择
  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>习惯日历</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* 习惯选择器 */}
        {habits.length > 0 && (
          <View style={styles.habitSelector}>
            <Text style={styles.habitSelectorLabel}>选择习惯：</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {habits.map(habit => (
                <TouchableOpacity
                  key={habit.id}
                  style={[
                    styles.habitChip,
                    selectedHabit === habit.id && styles.habitChipSelected
                  ]}
                  onPress={() => setSelectedHabit(habit.id)}
                >
                  <Text
                    style={[
                      styles.habitChipText,
                      selectedHabit === habit.id && styles.habitChipTextSelected
                    ]}
                  >
                    {habit.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* 日历视图 */}
        <View style={styles.calendarContainer}>
          <Calendar
            onDayPress={handleDayPress}
            markedDates={markedDates}
            theme={{
              selectedDayBackgroundColor: '#4CAF50',
              todayTextColor: '#4CAF50',
              arrowColor: '#4CAF50',
              textSectionTitleColor: '#666',
              selectedDayTextColor: 'white',
              dayTextColor: '#333',
              textDisabledColor: '#d9e1e8',
              dotColor: '#4CAF50',
              selectedDotColor: 'white',
            }}
          />
        </View>

        {/* 选中日期的完成情况 */}
        {selectedHabit && (
          <View style={styles.selectedDateInfo}>
            <Text style={styles.selectedDateTitle}>
              {selectedDate} 的完成情况
            </Text>
            <Text style={[
              styles.completionStatus,
              !completedHabits[selectedHabit]?.[selectedDate] && styles.completionStatusIncomplete
            ]}>
              {completedHabits[selectedHabit]?.[selectedDate] 
                ? '已完成' 
                : '未完成'}
            </Text>
          </View>
        )}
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
  habitSelector: {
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
  habitSelectorLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  habitChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  habitChipSelected: {
    backgroundColor: '#4CAF50',
  },
  habitChipText: {
    fontSize: 14,
    color: '#333',
  },
  habitChipTextSelected: {
    color: 'white',
    fontWeight: '500',
  },
  calendarContainer: {
    backgroundColor: 'white',
    margin: 16,
    marginBottom: 0,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    overflow: 'hidden',
  },
  selectedDateInfo: {
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    marginTop: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  selectedDateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  completionStatus: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: '500',
  },
  completionStatusIncomplete: {
    fontSize: 18,
    color: '#f44336',
    fontWeight: '500',
  },
});

export default CalendarScreen;