import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

function Header({ navigation, current }) {
  return (
    <LinearGradient colors={['#36099e', '#000000']} style={styles.header}>
      <Text style={styles.title}>Explorador de Animes</Text>
      <View style={styles.navigation}>
        <Pressable onPress={() => navigation.navigate('Inicio')}>
          <LinearGradient colors={['#a179ff', '#36099e']} style={styles.linkBackground}>
            <Text style={[styles.link, current === 'Inicio' && styles.active]}>Inicio</Text>
          </LinearGradient>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Favoritos')}>
          <LinearGradient colors={['#a179ff', '#36099e']} style={styles.linkBackground}>
            <Text style={[styles.link, current === 'Favoritos' && styles.active]}>Favoritos</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 22 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  navigation: { flexDirection: 'row', gap: 80, justifyContent: 'center', marginTop: 16 },
  linkBackground: { borderRadius: 15, paddingHorizontal: 18, paddingVertical: 8 },
  link: { color: '#fff', fontSize: 17, fontWeight: '600' },
  active: { textDecorationLine: 'underline' },
});

export default Header;