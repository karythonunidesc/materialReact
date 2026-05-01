import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";

export default function App() {
  const [nome, setNome] = useState("Pikachu");
  const [tipo, setTipo] = useState("Eletric");
  return (
    <View style={styles.container}>
      <View style={styles.areaCabecalho}>
        <Image
          style={{ width: 400, height: 150 }}
          source={require("./assets/logo.svg")}
        />
      </View>

      <View style={styles.areaImagem}>
        <View style={styles.imgPokemon}>
          <Text>Imagem do Pokemon</Text>
        </View>

        <View style={styles.descPokemon}>
          <Text>Nome:</Text>
          <Text>{nome}</Text>
        </View>

        <View style={styles.descPokemon}>
          <Text>Tipo:</Text>
          <Text>{tipo}</Text>
        </View>
      </View>

      <View style={styles.areaBotoes}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.textBtn}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.textBtn}>Next</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  areaCabecalho: {
    flex: 1,
    padding: 15,
  },
  areaImagem: {
    flex: 1,
    gap: 6,
    backgroundColor: "#23b802",
  },
  areaBotoes: {
    flex: 1,
    flexDirection: "row",
  },
  descPokemon: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#9a2323",
    gap: 6,
    color: "#fff",
    padding: 10,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  imgPokemon: {
    flex: 3,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },

  textBtn: {
    color: "#f8f8f8",
    fontSize: 16,
    fontWeight: "bold",
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    flexDirection: "row",
    height: 30,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    margin: 15,
    backgroundColor: "rgb(28, 138, 234)",
  },
});
