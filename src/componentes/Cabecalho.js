import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

export default function Cabecalho() {
  return (
    <View style={estilos.containerCabecalho}>
      <Text style={estilos.emojiHeader}>🦁</Text>
      <Text style={estilos.tituloPrincipal}>Mundo Animal</Text>
      <Text style={estilos.subtitulo}>Quantos animais você conhece?</Text>
      <View style={estilos.divisorHeader} />
    </View>
  );
}
