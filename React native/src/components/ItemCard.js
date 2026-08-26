import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

function ItemCard({ anime, favorito, onAddFavorite, onRemoveFavorite }) {
  const { mal_id, title, images, type, episodes, score } = anime;
  const imageUrl = images?.jpg?.image_url;

  return (
    <LinearGradient colors={['#804afd', '#270672']} style={styles.card}>
      {imageUrl && <Image source={{ uri: imageUrl }} style={styles.image} />}
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.data}>Tipo: {type || 'No informado'}</Text>
        <Text style={styles.data}>Capítulos: {episodes || 'No informado'}</Text>
        <Text style={styles.data}>Puntuación: {score || 'Sin puntuación'}</Text>
        <Pressable
          style={[styles.button, favorito && styles.removeButton]}
          onPress={() => (favorito ? onRemoveFavorite(mal_id) : onAddFavorite(anime))}
        >
          <Text style={styles.buttonText}>{favorito ? 'Sacar de favoritos' : 'Agregar a favoritos'}</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderColor: '#fff', borderRadius: 18, borderWidth: 2, elevation: 2, flexDirection: 'row', marginBottom: 14, overflow: 'hidden', shadowColor: '#3e2578', shadowOpacity: 0.2, shadowRadius: 5 },
  image: { backgroundColor: '#e9e2ff', height: 190, width: 125 },
  info: { flex: 1, padding: 14 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  data: { color: '#fff', fontSize: 14, marginBottom: 4 },
  button: { alignSelf: 'flex-start', backgroundColor: '#24056b', borderColor: '#fff', borderRadius: 10, borderWidth: 2, marginTop: 12, padding: 10 },
  removeButton: { backgroundColor: '#36099e' },
  buttonText: { color: '#fff', fontSize: 13, fontWeight: '600', textAlign: 'center' },
});

export default ItemCard;