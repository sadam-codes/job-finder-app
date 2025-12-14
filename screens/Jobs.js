import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import jobsData from '../data/jobsData.json';

function JobCard({ item }) {
  return (
    <View style={styles.jobCard}>
      <View style={styles.jobHeader}>
        <Image 
          source={{ uri: item.companyLogo }} 
          style={styles.companyLogo}
        />
        <View style={styles.companyInfo}>
          <Text style={styles.jobTitle}>{item.jobTitle}</Text>
          <Text style={styles.companyName}>{item.companyName}</Text>
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.location}>{item.location}</Text>
          </View>
        </View>
      </View>

      <View style={styles.jobDetails}>
        <View style={styles.detailRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.jobType}</Text>
          </View>
          <Text style={styles.salary}>{item.salary}</Text>
        </View>
        <View style={styles.metaInfo}>
          <Text style={styles.metaText}>{item.posted}</Text>
          <Text style={styles.metaSeparator}>•</Text>
          <Text style={styles.metaText}>{item.applicants} applicants</Text>
        </View>
      </View>

      <View style={styles.skillsContainer}>
        {item.skills.map((skill, index) => (
          <View key={index} style={styles.skillTag}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function Jobs() {
  return (
    <View style={styles.container}>
      <FlatList
        data={jobsData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <JobCard item={item} />}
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
  jobCard: {
    backgroundColor: '#ffffff',
    borderRadius: 0,
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  jobHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  companyLogo: {
    width: 56,
    height: 56,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: '#f3f2ef',
  },
  companyInfo: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
    lineHeight: 22,
  },
  companyName: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 6,
    lineHeight: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  location: {
    fontSize: 13,
    color: '#666666',
  },
  jobDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: '#e7f3ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#0077b5',
    fontWeight: '400',
  },
  salary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#666666',
  },
  metaSeparator: {
    fontSize: 12,
    color: '#666666',
    marginHorizontal: 6,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  skillTag: {
    backgroundColor: '#f3f2ef',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 6,
  },
  skillText: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '400',
  },
});
