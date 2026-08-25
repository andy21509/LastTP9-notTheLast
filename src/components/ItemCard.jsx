import "./ItemCard.css";
function ItemCard({ anime, onAddFavorite, onRemoveFavorite, favorito }) {
    const { mal_id, title, images, type, episodes, score } = anime;

    
    return (
        <section className="anime-card">
            <img src={images.jpg.image_url} alt={title} />

            <div className="anime-info">
                <h2>{title}</h2>

                <p>Tipo: {type }</p>

                <p>Capitulos: {episodes}</p>

                <p>Puntuacion: {score}</p>

                {favorito ? (
                    <button onClick={() => onRemoveFavorite(mal_id)}>
                        Sacar de favoritos
                    </button>
                ) : (
                    <button onClick={() => onAddFavorite(anime)}>
                        Agregar a favoritos
                    </button>
                )}
            </div>
        </section>
    );
}

export default ItemCard;