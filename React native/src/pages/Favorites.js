import { SafeAreaView, StyleSheet, Text } from 'react-native';
import Header from '../components/Header';
import ItemList from '../components/ItemList';

function Favorites({ navigation, favoritos, onRemoveFavorite }) {
  return (
    <SafeAreaView style={styles.screen}>
      <Header navigation={navigation} current="Favoritos" />
      <Text style={styles.heading}>Mis favoritos</Text>
      {favoritos.length === 0 ? (
        <Text style={styles.message}>Todavía no tenés animes favoritos.</Text>
      ) : (
        <ItemList
          animes={favoritos}
          favoritos={favoritos}
          onAddFavorite={() => {}}
          onRemoveFavorite={onRemoveFavorite}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#000', flex: 1 },
  heading: { color: '#fff', fontSize: 30, fontWeight: '700', marginBottom: 16, paddingHorizontal: 20, paddingTop: 22 },
  message: { color: '#fff', fontSize: 16, padding: 20, textAlign: 'center' },
});

export default Favorites;