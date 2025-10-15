import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../_layout";

type PostListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "PostList"
>;

export default function PostListScreen() {
  const navigation = useNavigation<PostListScreenNavigationProp>();

  const posts = [
    {
      id: "1",
      title: "React Native is Awesome",
      content: "React Native allows developers to build mobile apps using JavaScript and React.",
    },
    {
      id: "2",
      title: "State Management Tips",
      content: "Learn how to effectively manage state in React Native using Context and Redux.",
    },
    {
      id: "3",
      title: "UI Design Principles",
      content: "Good UI design improves usability and provides a better user experience.",
    },
  ];

  return (
    <View style={styles.container}>
      {posts.map((post) => (
        <TouchableOpacity
          key={post.id}
          style={styles.postButton}
          onPress={() =>
            navigation.navigate("PostDetail", {
              postId: post.id,
              title: post.title,
              content: post.content,
            })
          }
        >
          <Text style={styles.postTitle}>{post.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  postButton: { padding: 15, marginBottom: 15, backgroundColor: "#f4f4f4", borderRadius: 8 },
  postTitle: { fontSize: 18, fontWeight: "bold" },
});
