import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/pages/Home';
import Favorites from './src/pages/Favorites';

const Stack = createNativeStackNavigator();

function App() {
  const [favoritos, setFavoritos] = useState([]);
  const [favoritosCargados, setFavoritosCargados] = useState(false);

  useEffect(() => {
    const cargarFavoritos = async () => {
      const guardados = await AsyncStorage.getItem('favoritos');
      if (guardados) setFavoritos(JSON.parse(guardados));
      setFavoritosCargados(true);
    };

    cargarFavoritos();
  }, []);

  useEffect(() => {
    if (favoritosCargados) {
      AsyncStorage.setItem('favoritos', JSON.stringify(favoritos));
    }
  }, [favoritos, favoritosCargados]);

  const agregarFavorito = (anime) => {
    setFavoritos((actuales) => (
      actuales.some((favorito) => favorito.mal_id === anime.mal_id)
        ? actuales
        : [...actuales, anime]
    ));
  };

  const quitarFavorito = (id) => {
    setFavoritos((actuales) => actuales.filter((favorito) => favorito.mal_id !== id));
  };

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Inicio">
          {(props) => (
            <Home
              {...props}
              favoritos={favoritos}
              onAddFavorite={agregarFavorito}
              onRemoveFavorite={quitarFavorito}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Favoritos">
          {(props) => (
            <Favorites
              {...props}
              favoritos={favoritos}
              onRemoveFavorite={quitarFavorito}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
