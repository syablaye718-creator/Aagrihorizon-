import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../src/constants/theme';
import { GUIDES_AGRICULTURE } from '../../src/data/mockData';

const FILTRES = ['Tout', 'Céréales', 'Maraîchage', 'Arboriculture'];

export default function AgricultureScreen() {
  const [filtreActif, setFiltreActif] = useState('Tout');
  const [favoris, setFavoris] = useState([]);

  const toggleFavori = (id) => {
    setFavoris((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const guidesFiltres =
    filtreActif === 'Tout'
      ? GUIDES_AGRICULTURE
      : GUIDES_AGRICULTURE.filter((g) => g.categorie === filtreActif);

  return (
    <ScrollView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar}>
        {FILTRES.map((filtre) => (
          <TouchableOpacity
            key={filtre}
            style={[styles.chip, filtreActif === filtre && styles.chipActive]}
            onPress={() => setFiltreActif(filtre)}
          >
            <Text style={[styles.chipText, filtreActif === filtre && styles.chipTextActive]}>
              {filtre}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.list}>
        {guidesFiltres.map((guide) => {
          const estFavori = favoris.includes(guide.id);
          return (
            <View key={guide.id} style={[styles.card, SHADOWS.card]}>
              <View style={styles.cardHeader}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{guide.categorie}</Text>
                </View>
                <TouchableOpacity onPress={() => toggleFavori(guide.id)}>
                  <Ionicons
                    name={estFavori ? 'heart' : 'heart-outline'}
                    size={22}
                    color={estFavori ? COLORS.danger : COLORS.textMuted}
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.title}>{guide.titre}</Text>

              <View style={styles.metaRow}>
                <Text style={styles.metaText}>Cycle : {guide.cycle}</Text>
                <Text style={styles.metaText}>Rendement : {guide.rendement}</Text>
              </View>

              <Text style={styles.details}>{guide.details}</Text>
            </View>
          );
        })}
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
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  badge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold' },
  title: { fontSize: 17, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 8 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  metaText: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  details: { fontSize: 14, color: COLORS.textDark, lineHeight: 20 },
});
    
