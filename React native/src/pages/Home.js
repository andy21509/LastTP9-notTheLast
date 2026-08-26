import { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Header from '../components/Header';
import ItemList from '../components/ItemList';
import SearchBar from '../components/SearchBar';
import { buscarAnimes, obtenerAnimes } from '../services/api';

function Home({ navigation, favoritos, onAddFavorite, onRemoveFavorite }) {
  const [animes, setAnimes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarAnimes();
  }, []);

  const cargarAnimes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await obtenerAnimes();
      setAnimes(data || []);
    } catch (requestError) {
      setError('No fue posible obtener los animes.');
    } finally {
      setLoading(false);
    }
  };

  const realizarBusqueda = async () => {
    if (!search.trim()) {
      cargarAnimes();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await buscarAnimes(search.trim());
      setAnimes(data || []);
    } catch (requestError) {
      setError('No fue posible realizar la búsqueda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Header navigation={navigation} current="Inicio" />
      <View style={styles.content}>
        <Text style={styles.heading}>Explorá animes</Text>
        <SearchBar search={search} setSearch={setSearch} onSearch={realizarBusqueda} />
        
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#a179ff" />
            <Text style={styles.message}>Cargando información...</Text>
          </View>
        )}
        
        {error && !loading && <Text style={[styles.message, styles.error]}>{error}</Text>}
        
        {!loading && !error && animes.length === 0 && (
          <Text style={styles.message}>No encontramos resultados.</Text>
        )}
        
        {!loading && !error && animes.length > 0 && (
          <ItemList
            animes={animes}
            favoritos={favoritos}
            onAddFavorite={onAddFavorite}
            onRemoveFavorite={onRemoveFavorite}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#000', flex: 1 },
  content: { flex: 1, paddingHorizontal: 16 },
  heading: { color: '#fff', fontSize: 26, fontWeight: '700', marginVertical: 14 },
  center: { alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  message: { color: '#fff', fontSize: 16, padding: 20, textAlign: 'center' },
  error: { color: '#ffb4ab' },
});

export default Home;