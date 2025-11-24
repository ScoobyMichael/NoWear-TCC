import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import GetStarted from './src/screens/GetStarted';
import Logon from './src/screens/Logon';
import Inicio from './src/screens/Paginas/Inicio';
import PerfilNoWear from './src/screens/Paginas/PagsArtistas/PerfilNoWear';
import PainelArtista from './src/screens/Paginas/PagsArtistas/PainelArtista'
import Player from './src/screens/Paginas/PagTab/Player'; 
import Conta from './src/screens/Paginas/PagTab/Conta'
import PerfilArtista from './src/screens/Paginas/PagTab/PerfilArtista';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" translucent />
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="GetStarted">
        <Stack.Screen name="GetStarted" component={GetStarted} />
        <Stack.Screen name="Logon" component={Logon} />
        <Stack.Screen name="Inicio" component={Inicio}/>
         <Stack.Screen name="Player" component={Player}/>
         <Stack.Screen name="PerfilArtista" component={PerfilArtista} />
         <Stack.Screen name="PainelArtista" component={PainelArtista} />
         <Stack.Screen name="PerfilNoWear" component={PerfilNoWear} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

 


