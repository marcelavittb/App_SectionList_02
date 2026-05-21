import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/componentes/Cabecalho';
import Conteudo from './src/componentes/Conteudo';
import Rodape from './src/componentes/Rodape';

export default function App() {
  const autorApp = "Marcela e Helen";
  const dataApp = "21/05/2026";

  return (
    <SafeAreaView style={estilos.containerGeral}>
      <StatusBar barStyle="light-content" backgroundColor="#0d0d1a" />
      <Cabecalho />
      <Conteudo />
      <Rodape autor={autorApp} data={dataApp} />
    </SafeAreaView>
  );
}
