import "react-native-reanimated";
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens Blog
import PostListScreen from "./screens/PostListScreen";
import PostDetailScreen from "./screens/PostDetailScreen";

// Screens Social App
import TabNavigator from "./screens/TabNavigator";

// Screens E-commerce
import ShopTabNavigator from "./screens/ShopTabNavigator";

const Stack = createNativeStackNavigator();

export default function RootLayout() {
  return (
    <Stack.Navigator initialRouteName="Tabs">
      {/* Social App Tabs */}
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />

      {/* Blog Screens */}
      <Stack.Screen
        name="PostList"
        component={PostListScreen}
        options={{ title: "Blog Posts" }}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{ title: "Post Details" }}
      />

      {/* E-commerce Shop */}
      <Stack.Screen
        name="Shop"
        component={ShopTabNavigator}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
