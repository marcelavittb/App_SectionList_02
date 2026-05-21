import { StyleSheet, Platform } from 'react-native';

// Paleta: Dark nature — fundo escuro, verde vibrante, detalhes âmbar
const CORES = {
  fundo:          '#0d1117',
  fundoCard:      '#161b22',
  fundoInput:     '#1c2230',
  fundoBotao:     '#39d353',
  fundoSecao:     '#1e2a1e',
  bordaCard:      '#30363d',
  bordaInput:     '#2d8a4e',
  textoPrimario:  '#e6edf3',
  textoSecundario:'#8b949e',
  textoDestaque:  '#39d353',
  textoHeader:    '#ffffff',
  vermelho:       '#f85149',
  ambar:          '#d29922',
  roxo:           '#8957e5',
};

export const estilos = StyleSheet.create({

  // ── Geral ──────────────────────────────────────────────────────────
  containerGeral: {
    flex: 1,
    backgroundColor: CORES.fundo,
    paddingTop: Platform.OS === 'android' ? 36 : 0,
  },

  // ── Cabeçalho ──────────────────────────────────────────────────────
  containerCabecalho: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: CORES.fundo,
    borderBottomWidth: 1,
    borderBottomColor: CORES.bordaCard,
  },
  emojiHeader: {
    fontSize: 48,
    marginBottom: 6,
  },
  tituloPrincipal: {
    fontSize: 30,
    fontWeight: '800',
    color: CORES.textoHeader,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  subtitulo: {
    fontSize: 14,
    color: CORES.textoSecundario,
    marginTop: 4,
    letterSpacing: 0.5,
  },
  divisorHeader: {
    width: 40,
    height: 3,
    backgroundColor: CORES.textoDestaque,
    borderRadius: 2,
    marginTop: 12,
  },

  // ── Formulário ─────────────────────────────────────────────────────
  containerForm: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: CORES.fundo,
    borderBottomWidth: 1,
    borderBottomColor: CORES.bordaCard,
    gap: 10,
  },
  input: {
    width: '100%',
    backgroundColor: CORES.fundoInput,
    borderWidth: 1,
    borderColor: CORES.bordaInput,
    color: CORES.textoPrimario,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    fontSize: 15,
  },
  botao: {
    width: '100%',
    backgroundColor: CORES.fundoBotao,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 2,
    shadowColor: CORES.fundoBotao,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  textoBotao: {
    color: '#0d1117',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // ── Lista ──────────────────────────────────────────────────────────
  listaContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  cabecalhoSecao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.fundoSecao,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 6,
    borderLeftWidth: 3,
    borderLeftColor: CORES.textoDestaque,
  },
  textoCabecalhoSecao: {
    fontSize: 14,
    fontWeight: '700',
    color: CORES.textoDestaque,
    letterSpacing: 0.5,
  },
  badgeCount: {
    backgroundColor: CORES.textoDestaque,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeTexto: {
    color: '#0d1117',
    fontSize: 12,
    fontWeight: '800',
  },
  cardAnimal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.fundoCard,
    borderWidth: 1,
    borderColor: CORES.bordaCard,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 6,
  },
  emojiAnimal: {
    fontSize: 22,
    marginRight: 12,
  },
  textoAnimal: {
    flex: 1,
    fontSize: 16,
    color: CORES.textoPrimario,
    fontWeight: '500',
  },
  iconeRemover: {
    fontSize: 14,
    color: CORES.textoSecundario,
    paddingLeft: 8,
  },

  // ── Estado Vazio ───────────────────────────────────────────────────
  estadoVazio: {
    alignItems: 'center',
    marginTop: 50,
    paddingHorizontal: 30,
  },
  emojiVazio: {
    fontSize: 52,
    marginBottom: 12,
  },
  textoVazio: {
    fontSize: 17,
    color: CORES.textoPrimario,
    fontWeight: '600',
    textAlign: 'center',
  },
  textoVazioSub: {
    fontSize: 14,
    color: CORES.textoSecundario,
    marginTop: 6,
    textAlign: 'center',
  },

  // ── Rodapé ─────────────────────────────────────────────────────────
  containerRodape: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.fundoCard,
    borderTopWidth: 1,
    borderTopColor: CORES.bordaCard,
    paddingVertical: 12,
    paddingHorizontal: 20,
    gap: 12,
  },
  emojiRodape: {
    fontSize: 24,
  },
  rodapeTextos: {
    flex: 1,
  },
  textoRodapeAutor: {
    fontSize: 14,
    color: CORES.textoPrimario,
    fontWeight: '600',
  },
  textoRodapeData: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
});
