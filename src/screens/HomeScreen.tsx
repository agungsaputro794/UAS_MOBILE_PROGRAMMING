import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import ProfileCard from '../components/ProfileCard';
import data from '../../server/main.js';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <ProfileCard profile={data.profile} />
      <View style={styles.buttons}>
        <Button title="Lihat Profile" onPress={() => navigation.navigate('Profile')} />
        <Button title="Lihat Barang" onPress={() => navigation.navigate('Barang')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  buttons: { marginTop: 20, flexDirection: 'row', justifyContent: 'space-around' },
});
