import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import data from '../../server/main.js';

export default function BarangScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Barang</Text>
      {data.barang.map((b) => (
        <View key={b.id} style={styles.card}>
          <Text style={styles.nama}>{b.nama}</Text>
          <Text>Stok: {b.stok}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 10, marginBottom: 10 },
  nama: { fontWeight: 'bold' },
});
