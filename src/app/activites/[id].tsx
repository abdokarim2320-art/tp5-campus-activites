
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>
        <Pressable style={styles.button} onPress={() => router.replace('/activites')}>
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Catégorie</Text>
        <Text style={styles.value}>{activite.categorie}</Text>

        <Text style={styles.label}>Lieu</Text>
        <Text style={styles.value}>{activite.lieu}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{activite.description}</Text>

        <Text style={styles.label}>Capacité</Text>
        <Text style={styles.value}>{activite.capacite}</Text>

        <Text style={styles.label}>Inscrits</Text>
        <Text style={styles.value}>{activite.inscrits}</Text>

        <Text style={styles.label}>Places restantes</Text>
        <Text style={styles.value}>
          {activite.restantes === 0
            ? 'Complet'
            : `${activite.restantes} places libres`}
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace('/activites');
          }
        }}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F3F6FC',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
  },
  label: {
    fontSize: 14,
    color: '#777',
    marginTop: 12,
  },
  value: {
    fontSize: 17,
    color: '#222',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
