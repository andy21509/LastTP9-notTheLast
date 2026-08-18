import { useEffect, useState } from "react";
import { obtenerFrase } from "./services/api";

function App() {
  const [frases, setFrases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarFrase();
  }, []);

  const cargarFrase = async () => {
    try {
      setLoading(true);
      setError(null);

      const nuevaFrase = await obtenerFrase();

      setFrases((frasesActuales) => [
        ...frasesActuales,
        nuevaFrase
      ]);
    } catch (error) {
      setError("No fue posible obtener la frase.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Kanye Quotes</h1>

      <button onClick={cargarFrase}>
        Obtener otra frase
      </button>

      {loading && <p>Cargando información...</p>}

      {error && <p>{error}</p>}

      {!loading && frases.length === 0 && (
        <p>No encontramos frases.</p>
      )}

      <div>
        {frases.map((frase, index) => (
          <div key={index}>
            <p>{frase.quote}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;