import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../pages/Home/Home";
import notification from "../pages/notification";
import PerfilA from "../pages/perfilA";
import contestarstrike from "../pages/contestarstrike";
import premium from "../pages/premium";
import Acessibilidade from "../pages/acessibilidade";

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="notification" component={notification} />
      <Stack.Screen name="perfilA" component={PerfilA} />
      <Stack.Screen name="contestarstrike" component={contestarstrike} />
      <Stack.Screen name="premium" component={premium} />
      <Stack.Screen name="acessibilidade" component={Acessibilidade} />
    </Stack.Navigator>
  );
}
