
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from 'react-native';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';

export default function TelaInfoNovidades({ navigation }) {
  const [modalDetalheVisivel, setModalDetalheVisivel] = useState(false);
  const [novidadeSelecionada, setNovidadeSelecionada] = useState(null);

  const novidades = [
    {
      id: 1,
      versao: 'v2.4',
      data: 'Atualização Recente',
      tag: 'NOVO',
      titulo: 'Leitura Mais Estável no Sensor',
      resumo:
        'Melhoramos a leitura dos batimentos para evitar saltos ou valores errados ao mover o dedo.',
      detalhes:
        'Agora o aplicativo conta com melhorias no processamento das leituras dos batimentos. O objetivo é reduzir oscilações causadas por movimentos e apresentar resultados mais estáveis durante a medição.',
      icone: '♥',
    },
    {
      id: 2,
      versao: 'v2.3',
      data: 'Lembretes',
      tag: 'NOVO RECURSO',
      titulo: 'Avisos de Pausa e Respiração',
      resumo:
        'Lembretes suaves durante o dia para você reservar um momento para descansar.',
      detalhes:
        'Você pode receber avisos curtos durante o dia. O aplicativo lembra você de relaxar os ombros, beber água ou fazer uma pausa. Essas pequenas atitudes podem ajudar a criar uma rotina de autocuidado.',
      icone: '◷',
    },
    {
      id: 3,
      versao: 'v2.2',
      data: 'Bem-Estar',
      tag: 'CONTEÚDO',
      titulo: 'Módulo de Apoio Emocional',
      resumo:
        'Inclusão do botão SOS e de conteúdos com técnicas de respiração e acolhimento.',
      detalhes:
        'Adicionamos ferramentas de apoio emocional, incluindo o botão SOS e orientações de respiração. Esses recursos podem ajudar em momentos de ansiedade, mas não substituem acompanhamento profissional ou atendimento de saúde.',
      icone: '♡',
    },
  ];

  const abrirDetalhes = (item) => {
    setNovidadeSelecionada(item);
    setModalDetalheVisivel(true);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        {/* VOLTAR */}
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.navigate('TelaNovidades')}
          activeOpacity={0.75}
        >
          <Text style={styles.setaVoltar}>‹</Text>
          <Text style={styles.textoBotaoVoltar}>
            Voltar para Informativos
          </Text>
        </TouchableOpacity>

        {/* CABEÇALHO */}
        <View style={styles.cabecalho}>
          <View style={styles.iconeCabecalho}>
            <Text style={styles.iconeCabecalhoTexto}>✦</Text>
          </View>

          <Text style={styles.titulo}>Novidades do AXON</Text>

          <Text style={styles.subtitulo}>
            Confira as melhorias, atualizações e novos recursos desenvolvidos
            para tornar sua experiência ainda melhor.
          </Text>
        </View>

        {/* IDENTIFICAÇÃO */}
        <View style={styles.linhaSecao}>
          <Text style={styles.tituloSecao}>Últimas atualizações</Text>
          <View style={styles.contador}>
            <Text style={styles.textoContador}>
              {novidades.length} novidades
            </Text>
          </View>
        </View>

        {/* CARDS */}
        {novidades.map((item) => (
          <View key={item.id} style={styles.cardNovidade}>
            <View style={styles.cardTopo}>
              <View style={styles.iconeCard}>
                <Text style={styles.iconeCardTexto}>{item.icone}</Text>
              </View>

              <View style={styles.informacoesVersao}>
                <Text style={styles.versaoTexto}>{item.versao}</Text>
                <Text style={styles.dataTexto}>{item.data}</Text>
              </View>

              <View style={styles.badgeTag}>
                <Text style={styles.textoBadgeTag}>{item.tag}</Text>
              </View>
            </View>

            <View style={styles.divisor} />

            <Text style={styles.tituloNovidade}>{item.titulo}</Text>

            <Text style={styles.resumoNovidade}>{item.resumo}</Text>

            <TouchableOpacity
              style={styles.botaoSaberMais}
              onPress={() => abrirDetalhes(item)}
              activeOpacity={0.75}
            >
              <Text style={styles.textoSaberMais}>
                Ver detalhes
              </Text>
              <Text style={styles.setaDetalhes}>→</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* PRÓXIMAS ATUALIZAÇÕES */}
        <View style={styles.cardProximasAtt}>
          <View style={styles.proximasTopo}>
            <View style={styles.iconeFoguete}>
              <Text style={styles.iconeFogueteTexto}>🚀</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.tituloProximas}>
                Em breve no AXON
              </Text>
              <Text style={styles.subtituloProximas}>
                Estamos preparando novidades!
              </Text>
            </View>
          </View>

          <View style={styles.itemFuturo}>
            <View style={styles.pontoVerde} />
            <Text style={styles.textoFuturo}>
              Notificações inteligentes para alertar sobre leituras de BPM
              persistentemente elevadas.
            </Text>
          </View>
        </View>

        <Text style={styles.rodape}>
          AXON • Tecnologia e cuidado em um só lugar
        </Text>
      </ScrollView>

      {/* MODAL DE DETALHES */}
      <Modal
        animationType="fade"
        transparent
        visible={modalDetalheVisivel}
        onRequestClose={() => setModalDetalheVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {novidadeSelecionada && (
              <>
                <View style={styles.modalIcone}>
                  <Text style={styles.modalIconeTexto}>
                    {novidadeSelecionada.icone}
                  </Text>
                </View>

                <Text style={styles.modalVersao}>
                  VERSÃO {novidadeSelecionada.versao}
                </Text>

                <Text style={styles.modalTitulo}>
                  {novidadeSelecionada.titulo}
                </Text>

                <View style={styles.caixaTextoDetalhe}>
                  <Text style={styles.modalDetalheTexto}>
                    {novidadeSelecionada.detalhes}
                  </Text>
                </View>

                <Pressable
                  style={styles.botaoFecharModal}
                  onPress={() => setModalDetalheVisivel(false)}
                >
                  <Text style={styles.textoFecharModal}>Fechar</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F7',
  },

  scrollArea: {
    flex: 1,
    width: '100%',
  },

  scrollConteudo: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 45,
  },

  botaoVoltar: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 9,
    paddingHorizontal: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },

  setaVoltar: {
    fontSize: 25,
    color: VERDE_ESCURO,
    marginRight: 7,
    lineHeight: 26,
  },

  textoBotaoVoltar: {
    fontSize: 13,
    fontWeight: '600',
    color: VERDE_ESCURO,
  },

  cabecalho: {
    marginBottom: 25,
  },

  iconeCabecalho: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: VERDE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  iconeCabecalhoTexto: {
    fontSize: 27,
    color: '#FFFFFF',
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#30483F',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 14,
    color: '#788A82',
    lineHeight: 21,
  },

  linhaSecao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  tituloSecao: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#344B42',
  },

  contador: {
    backgroundColor: '#E5F1EC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  textoContador: {
    color: VERDE_ESCURO,
    fontSize: 11,
    fontWeight: 'bold',
  },

  cardNovidade: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E8EFEB',
    elevation: 2,
    shadowColor: '#526D60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },

  cardTopo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconeCard: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  iconeCardTexto: {
    fontSize: 22,
    color: VERDE_ESCURO,
    fontWeight: 'bold',
  },

  informacoesVersao: {
    flex: 1,
  },

  versaoTexto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3D5C4E',
  },

  dataTexto: {
    fontSize: 11,
    color: '#91A199',
    marginTop: 3,
  },

  badgeTag: {
    backgroundColor: '#E5F1EC',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },

  textoBadgeTag: {
    color: VERDE_ESCURO,
    fontSize: 9,
    fontWeight: 'bold',
  },

  divisor: {
    height: 1,
    backgroundColor: '#EEF2EF',
    marginVertical: 15,
  },

  tituloNovidade: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#354B42',
    marginBottom: 7,
  },

  resumoNovidade: {
    fontSize: 13,
    color: '#77857E',
    lineHeight: 20,
    marginBottom: 15,
  },

  botaoSaberMais: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EDF5F1',
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 9,
  },

  textoSaberMais: {
    fontSize: 12,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
  },

  setaDetalhes: {
    fontSize: 16,
    color: VERDE_ESCURO,
    marginLeft: 8,
  },

  cardProximasAtt: {
    backgroundColor: '#EAF3EF',
    borderRadius: 18,
    padding: 18,
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#DCEAE3',
  },

  proximasTopo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  iconeFoguete: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  iconeFogueteTexto: {
    fontSize: 21,
  },

  tituloProximas: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3D5C4E',
  },

  subtituloProximas: {
    fontSize: 11,
    color: '#82958B',
    marginTop: 3,
  },

  itemFuturo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 12,
  },

  pontoVerde: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: VERDE,
    marginTop: 5,
    marginRight: 10,
  },

  textoFuturo: {
    flex: 1,
    fontSize: 12,
    color: '#61766B',
    lineHeight: 19,
  },

  rodape: {
    textAlign: 'center',
    color: '#A0B0A7',
    fontSize: 11,
    marginTop: 25,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 48, 39, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 24,
    width: '100%',
    maxWidth: 450,
    alignItems: 'center',
    elevation: 8,
  },

  modalIcone: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  modalIconeTexto: {
    fontSize: 27,
    color: VERDE_ESCURO,
  },

  modalVersao: {
    fontSize: 11,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    backgroundColor: '#EAF3EF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 10,
  },

  modalTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 16,
    textAlign: 'center',
  },

  caixaTextoDetalhe: {
    backgroundColor: '#F5F9F7',
    padding: 16,
    borderRadius: 13,
    marginBottom: 20,
    width: '100%',
  },

  modalDetalheTexto: {
    fontSize: 13,
    color: '#64766D',
    lineHeight: 21,
    textAlign: 'left',
  },

  botaoFecharModal: {
    backgroundColor: VERDE,
    paddingVertical: 13,
    paddingHorizontal: 35,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },

  textoFecharModal: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
