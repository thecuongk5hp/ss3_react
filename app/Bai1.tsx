import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Bai1() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{
            uri: "https://fastly.picsum.photos/id/408/100/100.jpg?hmac=uVY1YwYsRbEEWFxlrewgehvUDUkdFxK_koR5rf9VF9s",
          }}
          style={styles.avatar}
          resizeMode="contain"
        />
        <Text style={styles.name}>Nguyen The Cuong</Text>
        <Text style={styles.title}>
          React Native Developer | UI/UX Enthusiast
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: "100%",
    maxWidth: 320,
  },
  avatar: {
    width: 80,
    height: 80,
    marginBottom: 16,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#007AFF",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  title: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
    fontStyle: "italic",
  },
});