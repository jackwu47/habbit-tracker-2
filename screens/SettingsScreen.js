import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true);

  const settingsSections = [
    {
      title: '通知设置',
      items: [
        {
          id: 'notifications',
          title: '习惯提醒',
          description: '接收习惯完成提醒',
          type: 'switch',
          value: notificationsEnabled,
          onValueChange: setNotificationsEnabled,
        },
      ],
    },
    {
      title: '外观设置',
      items: [
        {
          id: 'darkMode',
          title: '深色模式',
          description: '切换到深色主题',
          type: 'switch',
          value: darkModeEnabled,
          onValueChange: setDarkModeEnabled,
        },
      ],
    },
    {
      title: '数据管理',
      items: [
        {
          id: 'autoBackup',
          title: '自动备份',
          description: '自动备份习惯数据',
          type: 'switch',
          value: autoBackupEnabled,
          onValueChange: setAutoBackupEnabled,
        },
        {
          id: 'exportData',
          title: '导出数据',
          description: '导出习惯数据到文件',
          type: 'button',
          onPress: () => {},
        },
        {
          id: 'clearData',
          title: '清除数据',
          description: '清除所有习惯数据',
          type: 'button',
          onPress: () => {},
        },
      ],
    },
    {
      title: '关于',
      items: [
        {
          id: 'version',
          title: '版本',
          description: '1.0.0',
          type: 'info',
        },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {settingsSections.map(section => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.sectionContent}>
            {section.items.map(item => (
              <View key={item.id} style={styles.settingItem}>
                <View style={styles.settingItemLeft}>
                  <Text style={styles.settingItemTitle}>{item.title}</Text>
                  {item.description && (
                    <Text style={styles.settingItemDescription}>{item.description}</Text>
                  )}
                </View>
                {item.type === 'switch' && (
                  <Switch
                    value={item.value}
                    onValueChange={item.onValueChange}
                    trackColor={{ false: '#ccc', true: '#4CAF50' }}
                    thumbColor="white"
                  />
                )}
                {item.type === 'button' && (
                  <TouchableOpacity onPress={item.onPress}>
                    <Ionicons name="chevron-forward" size={20} color="#999" />
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginLeft: 16,
    marginBottom: 8,
  },
  sectionContent: {
    backgroundColor: 'white',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingItemLeft: {
    flex: 1,
  },
  settingItemTitle: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  settingItemDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default SettingsScreen;