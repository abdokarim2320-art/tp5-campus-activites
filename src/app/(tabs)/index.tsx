
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const total = activites.length;

  const completes = activites.filter(
    (a) => a.restantes === 0
  ).length;

  const disponibles = activites.filter(
    (a) => a.restantes > 0
  ).length;

  const placesRestantes = activites.reduce(
    (somme, a) => somme + a.restantes,
    0
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>
      <Text style={styles.subtitle}>
        Bienvenue sur votre espace universitaire
      </Text>

      <View style={styles.card}>
        <Text style={styles.number}>{total}</Text>
        <Text style={styles.label}>Total des activités</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{disponibles}</Text>
        <Text style={styles.label}>Activités disponibles</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{completes}</Text>
        <Text style={styles.label}>Activités complètes</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{placesRestantes}</Text>
        <Text style={styles.label}>Places restantes</Text>
      </View>

      <Link href="/activites" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Découvrir les activités</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: '#F3F6FC',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003796',
    marginTop: 30,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    marginBottom: 25,
    marginTop: 8,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  number: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003796',
  },
  label: {
    fontSize: 15,
    color: '#555',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginTop: 15,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
