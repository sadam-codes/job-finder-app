import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, ScrollView } from 'react-native';
import networkData from '../data/networkData.json';
import suggestionsData from '../data/suggestionsData.json';


function SuggestionsSlider() {
  return (
    <View style={styles.sliderContainer}>
      <Text style={styles.sectionTitle}>People you may know</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sliderContent}
      >
        {suggestionsData.map((item) => (
          <View key={item.id} style={styles.suggestionCard}>
            <Image
              source={{ uri: item.image }}
              style={styles.suggestionImage}
            />
            <Text style={styles.suggestionName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.suggestionSkill} numberOfLines={1}>
              {item.skill}
            </Text>
            <View style={styles.connectButton}>
              <Text style={styles.connectButtonText}>Connect</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
function PersonCard({ item }) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.skill}>{item.skill}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.buttonContainer}>
          <View
            style={[styles.actionButton, styles.acceptButton]}
          >
            <Text style={styles.acceptButtonText}>Accept</Text>
          </View>
          <View
            style={[styles.actionButton, styles.rejectButton]}
          >
            <Text style={styles.rejectButtonText}>Reject</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function MyNetwork() {
  const [connections] = useState(networkData);
  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={<SuggestionsSlider />}
        data={connections}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PersonCard
            item={item}
          />
        )}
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
  sliderContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 0,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  sliderContent: {
    paddingHorizontal: 12,
  },
  suggestionCard: {
    width: 140,
    backgroundColor: '#f3f2ef',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
  },
  suggestionImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  suggestionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
    textAlign: 'center',
    width: '100%',
  },
  suggestionSkill: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 12,
    textAlign: 'center',
    width: '100%',
  },
  connectButton: {
    backgroundColor: '#0077b5',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 16,
    width: '100%',
  },
  connectButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 0,
    padding: 12,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
    flexDirection: 'column',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
    lineHeight: 20,
  },
  skill: {
    fontSize: 13,
    color: '#0077b5',
    fontWeight: '400',
    marginBottom: 6,
    lineHeight: 18,
  },
  description: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 4,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
  },
  acceptButton: {
    backgroundColor: '#0077b5',
    borderColor: '#0077b5',
  },
  acceptButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  rejectButton: {
    backgroundColor: '#ffffff',
    borderColor: '#666666',
  },
  rejectButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '600',
  },
  acceptedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#e7f3ff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginTop: 4,
  },
  acceptedText: {
    color: '#0077b5',
    fontSize: 13,
    fontWeight: '600',
  },
});
