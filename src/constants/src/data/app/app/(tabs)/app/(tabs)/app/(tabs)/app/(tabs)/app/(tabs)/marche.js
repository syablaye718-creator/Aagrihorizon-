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
import { PRIX_MARCHE, ANNONCES_INITIALES } from '../../src/data/mockData';

export default function MarcheScreen() {
  const [annonces, setAnnonces] = useState(ANNONCES_INITIALES);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [titre, setTitre] = useState('');
  const [prix, setPrix] = useState('');
  const [localisation, setLocalisation] = useState('');
  const [telephone, setTelephone] = useState('');

  const contacterWhatsApp = (annonce) => {
    const message = encodeURIComponent(
      `Bonjour ${annonce.vendeur}, je vous contacte depuis l'application AgriHorizon concernant votre annonce : "${annonce.titre}".`
    );
    const url = `https://wa.me/${annonce.telephone}?text=${message}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('Info', 'Impossible d’ouvrir WhatsApp sur cet appareil.')
    );
  };

  const publierAnnonce = () => {
    if (!titre || !prix || !localisation) {
      Alert.alert('Champs requis', 'Veuillez remplir le produit, le prix et la localité.');
      return;
    }
    const nouvelle = {
      id: Date.now().toString(),
      type: 'VENTE',
      titre,
      prix,
      localisation,
      vendeur: 'Producteur AgriHorizon',
      telephone: telephone || '221770000000',
    };
    setAnnonces([nouvelle, ...annonces]);
    setTitre('');
    setPrix('');
    setLocalisation('');
    setTelephone('');
    setAfficherFormulaire(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Prix moyens du marché (Sénégal)</Text>
      <View style={[styles.priceTable, SHADOWS.card]}>
        {PRIX_MARCHE.map((item, index) => (
          <View
            key={item.id}
            style={[styles.priceRow, index < PRIX_MARCHE.length - 1 && styles.borderBottom]}
          >
            <View>
              <Text style={styles.prodName}>{item.produit}</Text>
              <Text style={styles.prodMarket}>{item.marche}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.prodPrice}>{item.prix}</Text>
              <Text style={styles.prodTrend}>{item.tendance}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.headerAnnonces}>
        <Text style={styles.sectionTitle}>Annonces Achat & Vente</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setAfficherFormulaire(!afficherFormulaire)}
        >
          <Ionicons name={afficherFormulaire ? 'close' : 'add'} size={18} color={COLORS.white} />
          <Text style={styles.addBtnText}>{afficherFormulaire ? 'Fermer' : 'Publier'}</Text>
        </TouchableOpacity>
      </View>

      {afficherFormulaire && (
        <View style={[styles.formCard, SHADOWS.card]}>
          <Text style={styles.formTitle}>Nouvelle annonce agricole</Text>
          <TextInput
            style={styles.input}
            placeholder="Produit et quantité (ex: 10 sacs d'oignon)"
            value={titre}
            onChangeText={setTitre}
          />
          <TextInput
            style={styles.input}
            placeholder="Prix proposé (ex: 8 500 FCFA / sac)"
            value={prix}
            onChangeText={setPrix}
          />
          <TextInput
            style={styles.input}
            placeholder="Ville ou Région (ex: Tambacounda)"
            value={localisation}
            onChangeText={setLocalisation}
          />
          <TextInput
            style={styles.input}
            placeholder="Numéro WhatsApp (ex: 221771234567)"
            keyboardType="phone-pad"
            value={telephone}
            onChangeText={setTelephone}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={publierAnnonce}>
            <Text style={styles.submitBtnText}>Publier l'annonce</Text>
          </TouchableOpacity>
        </View>
      )}

      {annonces.map((item) => (
        <View key={item.id} style={[styles.adCard, SHADOWS.card]}>
          <View style={styles.adTop}>
            <View
              style={[
                styles.typeBadge,
                {
                  backgroundColor:
                    item.type === 'VENTE' ? COLORS.primarySoft : COLORS.secondarySoft,
                },
              ]}
            >
              <Text
                style={[
                  styles.typeText,
                  { color: item.type === 'VENTE' ? COLORS.primary : '#9E7700' },
                ]}
              >
                {item.type}
              </Text>
            </View>
            <Text style={styles.adLocation}>
              <Ionicons name="location" size={13} color={COLORS.primary} /> {item.localisation}
            </Text>
          </View>

          <Text style={styles.adTitle}>{item.titre}</Text>
          <Text style={styles.adPrice}>{item.prix}</Text>
          <Text style={styles.adSeller}>Publié par : {item.vendeur}</Text>

          <TouchableOpacity style={styles.whatsappBtn} onPress={() => contacterWhatsApp(item)}>
            <Ionicons name="logo-whatsapp" size={18} color={COLORS.white} />
            <Text style={styles.whatsappText}>Contacter sur WhatsApp</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 10 },
  priceTable: { backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginBottom: 20 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10 },
  borderBottom: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  prodName: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark },
  prodMarket: { fontSize: 12, color: COLORS.textMuted },
  prodPrice: { fontSize: 14, fontWeight: 'bold', color: COLORS.primary },
  prodTrend: { fontSize: 11, color: '#2E7D32', fontWeight: '600' },
  headerAnnonces: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: { color: COLORS.white, fontWeight: 'bold', fontSize: 13, marginLeft: 4 },
  formCard: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.primary, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 10,
    backgroundColor: COLORS.background,
  },
  submitBtn: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitBtnText: { color: COLORS.textDark, fontWeight: 'bold', fontSize: 14 },
  adCard: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 14 },
  adTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  typeBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  typeText: { fontSize: 11, fontWeight: '800' },
  adLocation: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  adTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  adPrice: { fontSize: 15, fontWeight: '800', color: COLORS.primary, marginBottom: 4 },
  adSeller: { fontSize: 12, color: COLORS.textMuted, marginBottom: 12 },
  whatsappBtn: {
    flexDirection: 'row',
    backgroundColor: '#25D366',
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whatsappText: { color: COLORS.white, fontWeight: 'bold', fontSize: 14, marginLeft: 8 },
});
        
