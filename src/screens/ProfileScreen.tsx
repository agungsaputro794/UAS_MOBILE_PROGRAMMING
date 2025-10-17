import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import data from '../../server/main.js';

export default function ProfileScreen() {
  const profile = data.profile;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text>Nama: {profile.name}</Text>
      <Text>Email: {profile.email}</Text>
      <Text>Jabatan: {profile.position}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});
