import { TouchableOpacity, Text, View } from "react-native";

export function CardCars({ car, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 16, borderBottomWidth: 1 }}>
        <Text>{car.nome}</Text>
        <Text>{car.modelo}</Text>
      </View>
    </TouchableOpacity>
  );
}
