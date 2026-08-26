import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

function SearchBar({ search, setSearch, onSearch }) {
  return (
    <View style={styles.container}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={onSearch}
        placeholder="Buscar un anime..."
        placeholderTextColor="#7b8494"
        style={styles.input}
        returnKeyType="search"
      />
      <Pressable style={styles.button} onPress={onSearch}>
        <Text style={styles.buttonText}>Buscar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  input: { flex: 1, backgroundColor: '#fff', borderColor: '#d7dce5', borderRadius: 8, borderWidth: 1, color: '#1b2430', paddingHorizontal: 14, paddingVertical: 12 },
  button: { alignItems: 'center', backgroundColor: '#e09f3e', borderRadius: 8, justifyContent: 'center', paddingHorizontal: 16 },
  buttonText: { color: '#17213b', fontWeight: '700' },
});

export default SearchBar;