import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Bai2() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lần 1: Sắp xếp dọc</Text>
      <View style={styles.numberOne}>
        <View style={[styles.box, styles.box1]} />
        <View style={[styles.box, styles.box2]} />
        <View style={[styles.box, styles.box3]} />
        <View style={[styles.box, styles.box4]} />
        <View style={[styles.box, styles.box5]} />
      </View>
      <Text>Lần 2: Sắp xếp ngang</Text>
      <View style={styles.numberTwo}>
        <View style={[styles.box, styles.box1]} />
        <View style={[styles.box, styles.box2]} />
        <View style={[styles.box, styles.box3]} />
        <View style={[styles.box, styles.box4]} />
        <View style={[styles.box, styles.box5]} />
      </View>
      <Text>Lần 3: Sắp xếp dạng lưới</Text>
      <View style={styles.numberThree}>
        <View style={[styles.box, styles.box1]} />
        <View style={[styles.box, styles.box2]} />
        <View style={[styles.box, styles.box3]} />
        <View style={[styles.box, styles.box4]} />
        <View style={[styles.box, styles.box5]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#f2f4f7",
  },
  title: {
    fontWeight: 700,
  },
  numberOne: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  numberTwo: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  numberThree: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  box: {
    margin: 5,
  },
  box1: { backgroundColor: "#EF4444", width: 100, height: 40 },
  box2: { backgroundColor: "#F97316", width: 80, height: 50 },
  box3: { backgroundColor: "#22C55E", width: 120, height: 60 },
  box4: { backgroundColor: "#3B82F6", width: 90, height: 30 },
  box5: { backgroundColor: "#8B5CF6", width: 110, height: 55 },
});