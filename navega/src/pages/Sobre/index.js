import React, { useLayoutEffect } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

import { useRoute, useNavigation } from "@react-navigation/native";

export default function Sobre() {
  const route = useRoute();
  const navigation = useNavigation();
  // layouteffect instancia como useefect porem ele e sincrono
  // vai verificar se a pagina tem titulo, se nao tiver vai colocar usando ṕarametrto
  useLayoutEffect(() => {
    navigation.setOptions({
      title: route.params?.nome === "" ? "Pagina Sobre" : route.params?.nome,
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text>Pagina sobre</Text>
      <Text>{route.params?.email}</Text>
      <Text>{route.params?.nome}</Text>
      <Button
        title="TELA CONTATOS"
        onPress={() => navigation.navigate("Contato")}
      />

      <Button title="Voltar tela" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
