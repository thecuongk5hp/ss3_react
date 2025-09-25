import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import Bai1 from "./Bai1";
import Bai2 from "./Bai2";
import Bai3 from "./Bai3";
import Bai4 from "./Bai4";
import Bai5 from "./Bai5";
import Bai6 from "./Bai6";
import Bai8 from "./Bai8";

export default function RootLayout() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Bai1 />
      <Bai2 />
      <Bai3 />
      <Bai4 />
      <Bai5 />
      <Bai6 />
      <Bai8 />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
});