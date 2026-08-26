import { FlatList } from 'react-native';
import ItemCard from './ItemCard';

function ItemList({ animes, favoritos, onAddFavorite, onRemoveFavorite }) {
  return (
    <FlatList
      data={animes}
      keyExtractor={(anime) => String(anime.mal_id)}
      renderItem={({ item }) => (
        <ItemCard
          anime={item}
          favorito={favoritos.some((favorito) => favorito.mal_id === item.mal_id)}
          onAddFavorite={onAddFavorite}
          onRemoveFavorite={onRemoveFavorite}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}

export default ItemList;