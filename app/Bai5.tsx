import React from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

export default function Bai5() {
  const isIOS = Platform.OS === "ios";

  return (
    <View
      style={[styles.header, isIOS ? styles.headerIOS : styles.headerAndroid]}
    >
      <Text
        style={[styles.title, isIOS ? styles.titleIOS : styles.titleAndroid]}
      >
        Trang chủ
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  headerIOS: {
    backgroundColor: "#fff",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  titleIOS: {
    textAlign: "center",
    color: "#000",
  },
  headerAndroid: {
    backgroundColor: "#2196F3",
    elevation: 4,
  },
  titleAndroid: {
    textAlign: "left",
    color: "#fff",
  },
});