function ItemCard({ anime, agregarFavorito, sacarFavorito, favorito }) {
    const { mal_id, title, images, type, episodes, score } = anime;

    return (
        <section className="anime-card">
            <img src={images.jpg.image_url} alt={title} />

            <div className="anime-info">
                <h2>{title}</h2>

                <p>Tipo: {type || "Desconocido"}</p>

                <p>Capitulos: {episodes ?? "Desconocido"}</p>

                <p>Puntuacion: {" "} {score}</p>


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