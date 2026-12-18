
import { StyleSheet, Text, View } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Établissement</Text>
        <Text style={styles.value}>
          Faculté des Sciences Appliquées – Ouarzazate
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Module</Text>
        <Text style={styles.value}>Développement mobile – IAIL S5</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Application</Text>
        <Text style={styles.value}>CampusActivités</Text>
      </View>

      <Text style={styles.note}>
        Les données de cette application sont stockées localement.
        Aucune API ni base de données externe n'est utilisée.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 7,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
  },
  note: {
    marginTop: 10,
    color: '#444444',
    fontSize: 14,
    lineHeight: 22,
  },
});
