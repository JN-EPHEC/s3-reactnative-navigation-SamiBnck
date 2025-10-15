import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from "react-native";

import ProductListScreen from "./ProductListScreen";
import ProductDetailScreen from "./ProductDetailScreen";
import MyCartScreen from "./MyCartScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ShopStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Products" }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: "Product Details" }} />
    </Stack.Navigator>
  );
}

export default function ShopTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon = "";
          if (route.name === "Shop") icon = "🛍️";
          else if (route.name === "MyCart") icon = "🛒";

          return <Text style={{ fontSize: 18, color: focused ? "red" : "gray" }}>{icon}</Text>;
        },
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen name="Shop" component={ShopStack} />
      <Tab.Screen name="MyCart" component={MyCartScreen} />
    </Tab.Navigator>
  );
}
