import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";

function Favorites() {
    const [favoritos, setFavoritos] = useState([]);

    useEffect(() => {
        const guardados = localStorage.getItem("favoritos");

        if (guardados) {
            setFavoritos(JSON.parse(guardados));
        }
    }, []);

    const sacarFavorito = (id) => {
        const nuevosFavoritos = favoritos.filter(
            (favorito) => favorito.mal_id !== id
        );

        setFavoritos(nuevosFavoritos);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(nuevosFavoritos)
        );
    };

    return (
        <main className="container">
            <h2>Mis favoritos</h2>

            {favoritos.length === 0 ? (
                <p className="message">
                    Todavía no tenés animes favoritos.+
                </p>
            ) : (
                <ItemList
                    animes={favoritos}
                    favoritos={favoritos}
                    onAddFavorite={() => {}}
                    onRemoveFavorite={sacarFavorito}
                />
            )}
        </main>
    );
}

export default Favorites;