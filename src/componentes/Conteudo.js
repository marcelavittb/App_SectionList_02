import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  SectionList, Alert
} from 'react-native';
import { estilos } from '../styleSheet/estilos';

export default function Conteudo() {
  const [animalInput, setAnimalInput] = useState('');
  const [dataInput, setDataInput] = useState('');
  const [listaAnimais, setListaAnimais] = useState([]);

  function obterDataOrdenavel(stringData) {
    const partes = stringData.split('/');
    if (partes.length === 3) {
      return new Date(partes[2], partes[1] - 1, partes[0]).getTime();
    }
    return 0;
  }

  function adicionarAnimal() {
    if (!animalInput.trim() || !dataInput.trim()) {
      Alert.alert('Atenção', 'Preencha o nome do animal e a data.');
      return;
    }

    const novoAnimal = {
      id: Math.random().toString(),
      nome: animalInput.trim(),
    };

    let novaLista = [...listaAnimais];
    const secaoExistente = novaLista.find(s => s.title === dataInput);

    if (secaoExistente) {
      secaoExistente.data.push(novoAnimal);
    } else {
      novaLista.push({ title: dataInput, data: [novoAnimal] });
    }

    novaLista.sort((a, b) => obterDataOrdenavel(a.title) - obterDataOrdenavel(b.title));

    setListaAnimais(novaLista);
    setAnimalInput('');
    setDataInput('');
  }

  function confirmarExclusao(secaoTitle, id, nome) {
    Alert.alert(
      'Remover Animal',
      `Deseja remover "${nome}" da lista?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Remover', style: 'destructive', onPress: () => removerAnimal(secaoTitle, id) },
      ]
    );
  }

  function removerAnimal(secaoTitle, id) {
    let novaLista = listaAnimais
      .map(s => s.title === secaoTitle
        ? { ...s, data: s.data.filter(item => item.id !== id) }
        : s
      )
      .filter(s => s.data.length > 0);
    setListaAnimais(novaLista);
  }

  const emojisAnimais = ['🐘','🦊','🐬','🦋','🐆','🦜','🐢','🦓','🦒','🐙','🦅','🐻','🐊','🦈'];
  function emojiAleatorio(nome) {
    const idx = nome.charCodeAt(0) % emojisAnimais.length;
    return emojisAnimais[idx];
  }

  function renderItem({ item, section }) {
    return (
      <TouchableOpacity
        style={estilos.cardAnimal}
        onPress={() => confirmarExclusao(section.title, item.id, item.nome)}
        activeOpacity={0.75}
      >
        <Text style={estilos.emojiAnimal}>{emojiAleatorio(item.nome)}</Text>
        <Text style={estilos.textoAnimal}>{item.nome}</Text>
        <Text style={estilos.iconeRemover}>✕</Text>
      </TouchableOpacity>
    );
  }

  function renderHeaderSecao({ section: { title, data } }) {
    return (
      <View style={estilos.cabecalhoSecao}>
        <Text style={estilos.textoCabecalhoSecao}>📅 {title}</Text>
        <View style={estilos.badgeCount}>
          <Text style={estilos.badgeTexto}>{data.length}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={estilos.containerForm}>
        <TextInput
          style={estilos.input}
          placeholder="Nome do animal (ex: Leão)"
          placeholderTextColor="#666"
          value={animalInput}
          onChangeText={setAnimalInput}
        />
        <TextInput
          style={estilos.input}
          placeholder="Data (ex: 21/05/2026)"
          placeholderTextColor="#666"
          value={dataInput}
          onChangeText={setDataInput}
          keyboardType="numeric"
        />
        <TouchableOpacity style={estilos.botao} onPress={adicionarAnimal} activeOpacity={0.85}>
          <Text style={estilos.textoBotao}>＋  Adicionar</Text>
        </TouchableOpacity>
      </View>

      {listaAnimais.length === 0 && (
        <View style={estilos.estadoVazio}>
          <Text style={estilos.emojiVazio}>🌿</Text>
          <Text style={estilos.textoVazio}>Nenhum animal adicionado ainda.</Text>
          <Text style={estilos.textoVazioSub}>Comece adicionando um acima!</Text>
        </View>
      )}

      <SectionList
        sections={listaAnimais}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderHeaderSecao}
        contentContainerStyle={estilos.listaContainer}
      />
    </View>
  );
}
