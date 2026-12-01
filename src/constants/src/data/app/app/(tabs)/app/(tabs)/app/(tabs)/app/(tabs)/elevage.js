import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../src/constants/theme';
import { GUIDES_ELEVAGE } from '../../src/data/mockData';

const CATEGORIES = ['Tout', 'Volailles', 'Bovins', 'Ovins & Caprins'];

export default function ElevageScreen() {
  const [catActive, setCatActive] = useState('Tout');

  const items =
    catActive === 'Tout'
      ? GUIDES_ELEVAGE
      : GUIDES_ELEVAGE.filter((e) => e.categorie === catActive);

  return (
    <ScrollView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, catActive === cat && styles.chipActive]}
            onPress={() => setCatActive(cat)}
          >
            <Text style={[styles.chipText, catActive === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.id} style={[styles.card, SHADOWS.card]}>
            <View style={styles.topRow}>
              <Text style={styles.category}>{item.categorie}</Text>
              <Ionicons name="medkit" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.title}>{item.titre}</Text>
            <View style={styles.kpiBox}>
              <Text style={styles.kpiText}>{item.indicateur}</Text>
            </View>
            <Text style={styles.details}>{item.details}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  filterBar: { paddingHorizontal: 16, paddingVertical: 14 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: COLORS.textDark },
  chipTextActive: { color: COLORS.white },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  card: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 14 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  category: { fontSize: 12, fontWeight: 'bold', color: '#E65100' },
  title: { fontSize: 17, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 8 },
  kpiBox: {
    backgroundColor: COLORS.secondarySoft,
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  kpiText: { fontSize: 13, fontWeight: '700', color: '#8D6E00' },
  details: { fontSize: 14, color: COLORS.textDark, lineHeight: 20 },
});
    
