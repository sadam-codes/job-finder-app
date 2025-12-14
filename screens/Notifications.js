import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import notificationsData from '../data/notificationsData.json';

// Get icon based on notification type
function getNotificationIcon(type) {
  switch (type) {
    case 'like':
      return '👍';
    case 'comment':
      return '💬';
    case 'share':
      return '🔄';
    case 'connection':
      return '👥';
    case 'mention':
      return '📢';
    default:
      return '🔔';
  }
}

function NotificationCard({ item }) {
  return (
    <View style={styles.notificationCard}>
      <Image 
        source={{ uri: item.userImage }} 
        style={styles.userImage}
      />
      
      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <Text style={styles.icon}>{getNotificationIcon(item.type)}</Text>
          <Text style={styles.message}>
            <Text style={styles.userName}>{item.userName} </Text>
            {item.message}
          </Text>
        </View>
        {item.comment && (
          <Text style={styles.comment}>"{item.comment}"</Text>
        )}
        <Text style={styles.timeAgo}>{item.timeAgo}</Text>
      </View>

      {/* Post Image on right (if available) */}
      {item.postImage && (
        <Image 
          source={{ uri: item.postImage }} 
          style={styles.postImage}
        />
      )}
    </View>
  );
}

export default function Notifications() {
  return (
    <View style={styles.container}>
      <FlatList
        data={notificationsData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <NotificationCard item={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f2ef',
  },
  listContainer: {
    paddingVertical: 8,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 0,
    padding: 12,
    marginBottom: 8,
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  userImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
    flexDirection: 'column',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  icon: {
    fontSize: 18,
    marginRight: 6,
    marginTop: 2,
  },
  message: {
    fontSize: 14,
    color: '#000000',
    flex: 1,
    lineHeight: 20,
  },
  userName: {
    fontWeight: '600',
    color: '#000000',
  },
  comment: {
    fontSize: 13,
    color: '#666666',
    fontStyle: 'normal',
    marginTop: 6,
    marginBottom: 4,
    paddingLeft: 24,
    lineHeight: 18,
  },
  timeAgo: {
    fontSize: 12,
    color: '#666666',
    marginTop: 4,
  },
  postImage: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginLeft: 12,
    backgroundColor: '#f3f2ef',
  },
});
