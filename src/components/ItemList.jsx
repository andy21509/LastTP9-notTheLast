import ItemCard from "./ItemCard";

function ItemList({
    animes,
    agregarFavorito,
    sacarFavorito,
    favoritos
}) {
    return (
        <div className="anime-list">
            {animes.map((anime) => (
                <ItemCard
                    key={anime.mal_id}
                    anime={anime}
                    agregarFavorito={agregarFavorito}
                    sacarFavorito={sacarFavorito}
                    favorito={favoritos.some(
                        (favorito) => favorito.mal_id === anime.mal_id
                    )}
                />
            ))}
        </div>
    );
}

export default ItemList;