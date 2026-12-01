import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../src/constants/theme';
import { CONSEIL_DU_JOUR, ACTUALITES } from '../../src/data/mockData';

export default function AccueilScreen() {
  const router = useRouter();
  const [recherche, setRecherche] = useState('');

  const accesRapide = [
    { titre: 'Agriculture', icone: 'leaf', route: '/(tabs)/agriculture', couleur: '#2E7D32' },
    { titre: 'Élevage', icone: 'paw', route: '/(tabs)/elevage', couleur: '#E65100' },
    { titre: 'Marché', icone: 'cash', route: '/(tabs)/marche', couleur: '#F9A825' },
    { titre: 'Météo & Pro', icone: 'partly-sunny', route: '/(tabs)/profil', couleur: '#0277BD' },
  ];

  const actualitesFiltrees = ACTUALITES.filter(
    (item) =>
      item.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      item.resume.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <Ionicons name="leaf" size={24} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.brandName}>AgriHorizon</Text>
              <Text style={styles.slogan}>L'agriculture de demain commence aujourd'hui.</Text>
            </View>
          </View>

          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color={COLORS.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher une culture, un prix, un conseil..."
              placeholderTextColor={COLORS.textMuted}
              value={recherche}
              onChangeText={setRecherche}
            />
            {recherche.length > 0 && (
              <TouchableOpacity onPress={() => setRecherche('')}>
                <Ionicons name="close-circle" size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Accès rapide</Text>
          <View style={styles.quickGrid}>
            {accesRapide.map((item, idx) => (
              <TouchableOpacity
                key={idx}
                style={[styles.quickCard, SHADOWS.card]}
                onPress={() => router.push(item.route)}
              >
                <View style={[styles.iconCircle, { backgroundColor: item.couleur + '18' }]}>
                  <Ionicons name={item.icone} size={26} color={item.couleur} />
                </View>
                <Text style={styles.quickText}>{item.titre}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.tipCard, SHADOWS.card]}>
            <View style={styles.tipHeader}>
              <Ionicons name="bulb" size={22} color="#F57F17" />
              <Text style={styles.tipBadge}>CONSEIL DU JOUR</Text>
            </View>
            <Text style={styles.tipTitle}>{CONSEIL_DU_JOUR.titre}</Text>
            <Text style={styles.tipCategory}>{CONSEIL_DU_JOUR.categorie}</Text>
            <Text style={styles.tipContent}>{CONSEIL_DU_JOUR.contenu}</Text>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Actualités agricoles</Text>
            <Text style={styles.linkText}>Sénégal & Afrique</Text>
          </View>

          {actualitesFiltrees.map((actu) => (
            <View key={actu.id} style={[styles.newsCard, SHADOWS.card]}>
              <View style={styles.newsMeta}>
                <Text style={styles.newsZone}>{actu.zone}</Text>
                <Text style={styles.newsDate}>{actu.date}</Text>
              </View>
              <Text style={styles.newsTitle}>{actu.titre}</Text>
              <Text style={styles.newsResume}>{actu.resume}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.primary },
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 28,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  logoBadge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  brandName: { fontSize: 24, fontWeight: 'bold', color: COLORS.white },
  slogan: { fontSize: 12, color: COLORS.secondary, fontWeight: '600', marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14, color: COLORS.textDark },
  body: { padding: 18 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12 },
  quickGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 22 },
  quickCard: {
    width: '23%',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickText: { fontSize: 12, fontWeight: '700', color: COLORS.textDark },
  tipCard: {
    backgroundColor: COLORS.secondarySoft,
    borderLeftWidth: 5,
    borderLeftColor: COLORS.secondary,
    borderRadius: 14,
    padding: 16,
    marginBottom: 22,
  },
  tipHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  tipBadge: { fontSize: 12, fontWeight: '800', color: '#F57F17', marginLeft: 6 },
  tipTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 2 },
  tipCategory: { fontSize: 12, color: COLORS.primary, fontWeight: '600', marginBottom: 8 },
  tipContent: { fontSize: 14, color: COLORS.textDark, lineHeight: 20 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  linkText: { fontSize: 12, color: COLORS.primary, fontWeight: '700' },
  newsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  newsMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  newsZone: { fontSize: 12, fontWeight: '700', color: COLORS.primary },
  newsDate: { fontSize: 12, color: COLORS.textMuted },
  newsTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 6 },
  newsResume: { fontSize: 13, color: COLORS.textMuted, lineHeight: 19 },
});
