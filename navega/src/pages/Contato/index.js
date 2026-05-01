import React from "react";
import { View, Text, Button } from "react-native";

import { useNavigation, StackActions } from "@react-navigation/native";

export default function Contato() {
  const navigation = useNavigation();

  // stackactions tem metodo pop para voltar uma pilha, e totop para zerar a pilha
  function handleHome() {
    navigation.dispatch(StackActions.popToTop());
  }

  return (
    <View>
      <Text>Pagina Contato</Text>
      <Button title="VOLTAR HOME" onPress={handleHome} />
    </View>
  );
}
