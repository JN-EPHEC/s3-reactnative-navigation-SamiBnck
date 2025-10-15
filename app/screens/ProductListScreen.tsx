import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

type Product = { id: string; name: string; description: string };

type ShopStackParamList = {
  ProductList: undefined;
  ProductDetail: { productId: string; name: string; description: string };
};

type NavigationProp = NativeStackNavigationProp<ShopStackParamList, "ProductList">;

export default function ProductListScreen() {
  const navigation = useNavigation<NavigationProp>();

  const products: Product[] = [
    { id: "1", name: "Laptop", description: "A high performance laptop." },
    { id: "2", name: "Mouse", description: "Wireless mouse." },
    { id: "3", name: "Keyboard", description: "Mechanical keyboard." },
  ];

  return (
    <View style={styles.container}>
      {products.map((product) => (
        <TouchableOpacity
          key={product.id}
          style={styles.productButton}
          onPress={() =>
            navigation.navigate("ProductDetail", {
              productId: product.id,
              name: product.name,
              description: product.description,
            })
          }
        >
          <Text style={styles.productName}>{product.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  productButton: { padding: 15, marginBottom: 15, backgroundColor: "#f4f4f4", borderRadius: 8 },
  productName: { fontSize: 18, fontWeight: "bold" },
});
