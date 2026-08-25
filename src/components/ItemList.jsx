import ItemCard from "./ItemCard";
import "./ItemList.css";

function ItemList({ animes, onAddFavorite, onRemoveFavorite, favoritos }) {
    return (
        <div className="anime-list">
            {animes.map((anime) => (
                <ItemCard
                    key={anime.mal_id}
                    anime={anime}
                    onAddFavorite={onAddFavorite}
                    onRemoveFavorite={onRemoveFavorite}
                    favorito={favoritos.some(
                        (favorito) => favorito.mal_id === anime.mal_id
                    )}
                />
            ))}
        </div>
    );
}

export default ItemList;