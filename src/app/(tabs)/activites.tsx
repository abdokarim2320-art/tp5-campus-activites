
import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { CarteActivite } from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function Activites() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  let liste = [...activites];

  if (categorie) {
    liste = liste.filter(
      (activite) => activite.categorie === categorie
    );
  }

  if (disponibles === '1') {
    liste = liste.filter(
      (activite) => activite.restantes > 0
    );
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Les activités du campus</Text>

      <Text style={styles.sousTitre}>
        {liste.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={liste}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.vide}>
            Aucune activité ne correspond aux filtres.
          </Text>
        }
        contentContainerStyle={styles.liste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  titre: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 8,
  },
  sousTitre: {
    fontSize: 15,
    color: '#666666',
    marginBottom: 15,
  },
  liste: {
    paddingBottom: 25,
  },
  vide: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#777777',
  },
});
