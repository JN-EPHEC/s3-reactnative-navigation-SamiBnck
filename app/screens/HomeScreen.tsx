import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🏠 Welcome to the App!</Text>

      {/* Bouton vers E-commerce */}
      <Button
        title="Aller vers l'e-commerce"
        onPress={() => navigation.navigate("Shop")}
      />
      {/* Bouton vers Blog */}
      <Button
        title="Aller vers le Blog"
        onPress={() => navigation.navigate("PostList")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
