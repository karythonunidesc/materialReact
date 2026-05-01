import { View, Text, FlatList } from "react-native";
import { useState, useEffect } from "react";
import { getCars } from "../service/api";
import { CardCars } from "../components/CardCar";

export default function HomeScreen({ navigation }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCars()
      .then((data) => setCars(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Text>Carregando...</Text>;
  }

  return (
    <FlatList
      data={cars}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CardCars
          car={item}
          onPress={() => navigation.navigate("Detalhes", { car: item })}
        />
      )}
    />
  );
}
