
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const activite = activites.find(
    (element) => element.id === id
  );

  function revenir() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  }

  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>

        <Text style={styles.texte}>
          Identifiant non reconnu : {id ?? 'absent'}
        </Text>

        <Pressable style={styles.bouton} onPress={revenir}>
          <Text style={styles.boutonTexte}>
            Retour aux activités
          </Text>
        </Pressable>
      </View>
    );
  }

  const complete = activite.restantes === 0;

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.titre}>{activite.titre}</Text>

      <Text style={styles.texte}>
        Catégorie : {activite.categorie}
      </Text>

      <Text style={styles.texte}>
        Lieu : {activite.lieu}
      </Text>

      <Text style={styles.texte}>
        Description : {activite.description}
      </Text>

      <View style={styles.carte}>
        <Text style={styles.info}>
          Capacité : {activite.capacite}
        </Text>

        <Text style={styles.info}>
          Inscrits : {activite.inscrits}
        </Text>

        <Text style={styles.info}>
          Places restantes : {activite.restantes}
        </Text>

        <Text style={styles.statut}>
          Statut : {complete ? 'Complet' : 'Disponible'}
        </Text>
      </View>

      <Pressable style={styles.bouton} onPress={revenir}>
        <Text style={styles.boutonTexte}>
          Retour aux activités
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  titre: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 15,
  },
  texte: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 12,
  },
  carte: {
    backgroundColor: '#F2F7FD',
    padding: 16,
    borderRadius: 12,
    marginTop: 15,
  },
  info: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333333',
  },
  statut: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#16803C',
    marginTop: 5,
  },
  bouton: {
    backgroundColor: '#003796',
    padding: 14,
    borderRadius: 10,
    marginTop: 22,
  },
  boutonTexte: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
