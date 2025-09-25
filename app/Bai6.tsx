import React, { useEffect, useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const products = Array.from({ length: 20 }, (_, i) => ({
  id: i.toString(),
  name: `Sản phẩm ${i + 1}`,
}));

export default function Bai6() {
  const { width, height } = useWindowDimensions();
  const [numColumns, setNumColumns] = useState(2);

  useEffect(() => {
    const isTablet = width >= 768;
    const isLandscape = width > height;

    if (isTablet) {
      setNumColumns(4);
    } else if (isLandscape) {
      setNumColumns(3);
    } else {
      setNumColumns(2);
    }
  }, [width, height]);

  const itemSize = width / numColumns - 16;

  const renderItem = ({ item }: any) => (
    <View style={[styles.item, { width: itemSize, height: itemSize }]}>
      <Text style={styles.text}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          { backgroundColor: Platform.OS === "android" ? "#2196f3" : "#fff" },
        ]}
      >
        <Text
          style={[
            styles.headerText,
            { color: Platform.OS === "android" ? "#fff" : "#000" },
          ]}
        >
          Trang chủ
        </Text>
      </View>
      <FlatList
        data={products}
        key={numColumns}
        numColumns={numColumns}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingTop: 70,
    paddingBottom: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  list: {
    padding: 8,
  },
  item: {
    margin: 4.5,
    backgroundColor: "#4dabf7",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  text: {
    color: "#fff",
    fontWeight: "bold",
  },
});