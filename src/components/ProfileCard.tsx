import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileCard({ profile }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{profile.name}</Text>
      <Text>{profile.email}</Text>
      <Text>{profile.position}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderWidth: 1, borderColor: '#ccc', borderRadius: 10, backgroundColor: '#f9f9f9' },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});
