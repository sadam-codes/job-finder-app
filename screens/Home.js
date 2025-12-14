import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import postsData from '../data/postsData.json';

// Component to display each post
function PostCard({ item }) {
  return (
    <View style={styles.postCard}>
      {/* Post Header - User Info */}
      <View style={styles.postHeader}>
        <Image 
          source={{ uri: item.userImage }} 
          style={styles.userImage}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.userName}</Text>
          <Text style={styles.userRole}>{item.userRole} • {item.timeAgo}</Text>
        </View>
      </View>

      {/* Post Content */}
      <Text style={styles.postText}>{item.postText}</Text>

      {/* Post Image */}
      {item.postImage && (
        <Image 
          source={{ uri: item.postImage }} 
          style={styles.postImage}
          resizeMode="cover"
        />
      )}

      {/* Post Footer - Actions */}
      <View style={styles.postFooter}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>👍</Text>
          <Text style={styles.actionText}>{item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>{item.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🔄</Text>
          <Text style={styles.actionText}>{item.shares}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function Home() {
  return (
    <View style={styles.container}>
      <FlatList
        data={postsData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PostCard item={item} />}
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
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 0,
    padding: 12,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
    lineHeight: 20,
  },
  userRole: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 16,
  },
  postText: {
    fontSize: 14,
    color: '#000000',
    lineHeight: 20,
    marginBottom: 12,
    paddingHorizontal: 0,
  },
  postImage: {
    width: '100%',
    height: 280,
    borderRadius: 0,
    marginBottom: 12,
    backgroundColor: '#f3f2ef',
  },
  postFooter: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingTop: 8,
    paddingBottom: 4,
    justifyContent: 'space-around',
    marginTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    flex: 1,
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 6,
  },
  actionText: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '400',
  },
});
