import { View, Text, Button, FlatList, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';

export default function Index() {
  // Estado para la lista de productos
  const [products, setProducts] = useState([
    { id: '1', name: 'Producto de ejemplo 1' },
    { id: '2', name: 'Producto de ejemplo 2' },
  ]);

  // Función para agregar un producto nuevo
  const addProduct = () => {
    const newProduct = {
      id: (products.length + 1).toString(),
      name: `Producto ${products.length + 1}`,
    };
    setProducts([newProduct, ...products]); // Lo agrega al principio
    Alert.alert('Producto agregado', newProduct.name);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Bienvenido a mi Wallapop!</Text>
      <Button title="Crear anuncio" onPress={addProduct} />

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <Text>{item.name}</Text>
          </View>
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    marginTop: 20,

  