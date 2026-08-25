import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ItemList from "../components/ItemList";
import {obtenerAnimes, buscarAnimes} from "../services/api";
import "./Home.css";

function Home() {
    const [animes, setAnimes] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [favoritos, setFavoritos] = useState(() => {
        const favoritosGuardados = localStorage.getItem("favoritos");

        return favoritosGuardados
            ? JSON.parse(favoritosGuardados)
            : [];
    });

    useEffect(() => {
        cargarAnimes();
    }, []);

    useEffect(() => {
        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );
    }, [favoritos]);

    const cargarAnimes = async () => {
        try {
            setLoading(true);
            setError(null);

            const resultados = await obtenerAnimes();

            setAnimes(resultados);
        } catch (error) {
            setError(
                "No fue posible obtener los animes."
            );
        } finally {
            setLoading(false);
        }
    };

    const realizarBusqueda = async () => {
        if (search.trim() === "") {
            cargarAnimes();
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const resultados = await buscarAnimes(search);

            setAnimes(resultados);
        } catch (error) {
            setError(
                "No fue posible realizar la búsqueda."
            );
        } finally {
            setLoading(false);
        }
    };

    const agregarFavorito = (anime) => {
        const yaExiste = favoritos.some(
            (favorito) =>
                favorito.mal_id === anime.mal_id
        );

        if (!yaExiste) {
            setFavoritos([
                ...favoritos,
                anime
            ]);
        }
    };

    const quitarFavorito = (id) => {
        const nuevosFavoritos = favoritos.filter(
            (favorito) =>
                favorito.mal_id !== id
        );

        setFavoritos(nuevosFavoritos);
    };

    const animesFiltrados = animes.filter((anime) =>
        anime.title
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <main className="container">
            <h2>Explorá animes</h2>

            <SearchBar
                search={search}
                setSearch={setSearch}
                onSearch={realizarBusqueda}
            />

            {loading && (
                <p className="message">
                    Cargando información...
                </p>
            )}

            {error && (
                <p className="message error">
                    {error}
                </p>
            )}

            {!loading &&
                !error &&
                animesFiltrados.length === 0 && (
                    <p className="message">
                        No encontramos resultados.
                    </p>
                )}

            {!loading &&
                !error &&
                animesFiltrados.length > 0 && (
                    <ItemList
                        animes={animesFiltrados}
                        onAddFavorite={agregarFavorito}
                        onRemoveFavorite={quitarFavorito}
                        favoritos={favoritos}
                    />
                )}
        </main>
    );
}

export default Home;