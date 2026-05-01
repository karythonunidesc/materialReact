import { View, Text } from "react-native";

export default function ({ route }) {
  const { car } = route.params;
  return (
    <View style={{ padding: 20 }}>
      <Text>Nome: {car.nome}</Text>
      <Text>Marca: {car.marca}</Text>
      <Text>Ano: {car.ano}</Text>
    </View>
  );
}
