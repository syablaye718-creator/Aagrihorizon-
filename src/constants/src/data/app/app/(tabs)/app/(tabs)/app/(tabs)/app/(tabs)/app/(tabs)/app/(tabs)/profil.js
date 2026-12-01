import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../../src/constants/theme';
import { METEO_REGIONS, FORMATIONS } from '../../src/data/mockData';

export default function ProfilScreen() {
  const [onglet, setOnglet] = useState('meteo');
  const [utilisateur, setUtilisateur] = useState(null);
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Agriculteur / Entrepreneur');

  const connecterUtilisateur = () => {
    if (!nom || !email) {
      Alert.alert('Erreur', 'Veuillez saisir votre nom et votre email.');
      return;
    }
    setUtilisateur({ nom, email, role });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.subNav}>
        <TouchableOpacity
          style={[styles.subTab, onglet === 'meteo' && styles.subTabActive]}
          onPress={() => setOnglet('meteo')}
        >
          <Text style={[styles.subTabText, onglet === 'meteo' && styles.subTabTextActive]}>
            Météo
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.subTab, onglet === 'formation' && styles.subTabActive]}
          onPress={() => setOnglet('formation')}
        >
          <Text style={[styles.subTabText, onglet === 'formation' && styles.subTabTextActive]}>
            Formations
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.subTab, onglet === 'compte' && styles.subTabActive]}
          onPress={() => setOnglet('compte')}
        >
          <Text style={[styles.subTabText, onglet === 'compte' && styles.subTabTextActive]}>
            Mon Compte
          </Text>
        </TouchableOpacity>
      </View>

      {onglet === 'meteo' && (
        <View>
          <Text style={styles.sectionTitle}>Bulletin Agrométéorologique</Text>
          {METEO_REGIONS.map((m, idx) => (
            <View key={idx} style={[styles.card, SHADOWS.card]}>
              <View style={styles.rowBetween}>
                <Text style={styles.regionName}>{m.region}</Text>
                <Text style={styles.tempText}>{m.temp}</Text>
              </View>
              <Text style={styles.weatherMeta}>
                Humidité : {m.humidite} • Vent : {m.vent}
              </Text>
              <View style={styles.alertBox}>
                <Ionicons name="warning" size={16} color="#E65100" />
                <Text style={styles.alertText}>{m.alerte}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {onglet === 'formation' && (
        <View>
          <Text style={styles.sectionTitle}>Académie & Ressources Jeunes</Text>
          {FORMATIONS.map((f) => (
            <View key={f.id} style={[styles.card, SHADOWS.card]}>
              <Text style={styles.badgeFormation}>{f.niveau}</Text>
              <Text style={styles.cardTitle}>{f.titre}</Text>
              <Text style={styles.weatherMeta}>{f.duree}</Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => Alert.alert(f.titre, 'Module pédagogique ouvert en mode lecture.')}
              >
                <Text style={styles.primaryBtnText}>Ouvrir le guide pratique</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {onglet === 'compte' && (
        <View>
          {!utilisateur ? (
            <View style={[styles.card, SHADOWS.card]}>
              <Text style={styles.cardTitle}>Créer un compte / Se connecter</Text>
              <TextInput
                style={styles.input}
                placeholder="Nom complet"
                value={nom}
                onChangeText={setNom}
              />
              <TextInput
                style={styles.input}
                placeholder="Adresse email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                style={styles.input}
                placeholder="Profil (Agriculteur, Éleveur, Acheteur...)"
                value={role}
                onChangeText={setRole}
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={connecterUtilisateur}>
                <Text style={styles.primaryBtnText}>Accéder à mon tableau de bord</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={[styles.card, SHADOWS.card]}>
              <Text style={styles.badgeFormation}>MEMBRE VÉRIFIÉ</Text>
              <Text style={styles.cardTitle}>{utilisateur.nom}</Text>
              <Text style={styles.weatherMeta}>
                {utilisateur.email} • {utilisateur.role}
              </Text>
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: COLORS.danger, marginTop: 12 }]}
                onPress={() => setUtilisateur(null)}
              >
                <Text style={styles.primaryBtnText}>Se déconnecter</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={[styles.card, SHADOWS.card]}>
            <Text style={styles.cardTitle}>À propos & Contact AgriHorizon</Text>
            <Text style={styles.aboutText}>
              AgriHorizon accompagne la modernisation agricole au Sénégal et en Afrique en
              connectant producteurs, éleveurs, acheteurs et jeunes porteurs de projets.
            </Text>
            <TouchableOpacity
              style={styles.whatsappSupportBtn}
              onPress={() => Linking.openURL('https://wa.me/221770000000')}
            >
              <Ionicons name="logo-whatsapp" size={18} color={COLORS.white} />
              <Text style={styles.primaryBtnText}>  Contacter l'équipe sur WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  subNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },
  subTab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  subTabActive: { backgroundColor: COLORS.primary },
  subTabText: { fontSize: 13, fontWeight: '700', color: COLORS.textMuted },
  subTabTextActive: { color: COLORS.white },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12 },
  card: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  regionName: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark },
  tempText: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  weatherMeta: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, marginBottom: 10 },
  alertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondarySoft,
    padding: 10,
    borderRadius: 8,
  },
  alertText: { fontSize: 12, color: COLORS.textDark, marginLeft: 8, flex: 1 },
  badgeFormation: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 14 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    marginTop: 10,
    backgroundColor: COLORS.background,
  },
  aboutText: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20, marginBottom: 12 },
  whatsappSupportBtn: {
    flexDirection: 'row',
    backgroundColor: '#25D366',
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
    
