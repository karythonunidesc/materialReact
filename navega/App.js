import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./src/pages/Home";
import Sobre from "./src/pages/Sobre";
import Contato from "./src/pages/Contato";

const Stack = createNativeStackNavigator();
// props do StackScreen - options possui alguns paramentros como title para mudar o titulo, header style para mudar cor, hender show para tirar o header
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: "Tela inicio",
            headerStyle: {
              backgroundColor: "#121212",
            },

            headerTintColor: "#fff",
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="Sobre"
          component={Sobre}
          options={{
            title: "Pagina Sobre",
          }}
        />

        <Stack.Screen name="Contato" component={Contato} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
