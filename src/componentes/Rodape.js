import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styleSheet/estilos';

export default function Rodape({ autor, data }) {
  return (
    <View style={estilos.containerRodape}>
      <Text style={estilos.emojiRodape}>🐾</Text>
      <View style={estilos.rodapeTextos}>
        <Text style={estilos.textoRodapeAutor}>{autor}</Text>
        <Text style={estilos.textoRodapeData}>{data}</Text>
      </View>
    </View>
  );
}
