import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {

  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then((response) => response.json())
      .then((data) => {
        if (data.meals) {
          setProducts(data.meals.slice(0, 5));
        }
      })
      .catch((error) => console.log(error));
  }, []);


  return (
    <ScrollView style={styles.container}>
      {products.map((item) => (
        <View key={item.idMeal} style={styles.card}>
          <Image
            source={{ uri: item.strMealThumb }}
            style={styles.image}
          />
          <View style={styles.desc}>
            <Text style={styles.title}>{item.strMeal}</Text>
            <Text style={styles.desc}>{item.strCategory}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  card: {
    flexDirection: "row",
    padding: 15,
    margin: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
  },
  image: {
    width: 100,
    aspectRatio: 1,
    height: 120,
    resizeMode: "contain",
  },
  desc: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    color: "green",
    marginTop: 5,
  },
});