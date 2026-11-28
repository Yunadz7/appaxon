
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Modal,
  Pressable,
} from 'react-native';

export default function TelaApoio({ navigation }) {
  const [modalContatoVisivel, setModalContatoVisivel] = useState(false);

  const fazerLigacao = (numero) => {
    Linking.openURL(`tel:${numero}`);
  };

  const abrirLink = (url) => {
    Linking.openURL(url);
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
          activeOpacity={0.7}
        >
          <Text style={styles.textoBotaoVoltar}>
            ← Voltar para Informativos
          </Text>
        </TouchableOpacity>

        {/* CABEÇALHO */}
        <View style={styles.cabecalho}>
          <Text style={styles.etiqueta}>AXON • APOIO</Text>

          <Text style={styles.titulo}>
            🆘 Canais de Apoio
          </Text>

          <Text style={styles.subtitulo}>
            Você não precisa enfrentar momentos difíceis sozinho. Conheça os canais de acolhimento e atendimento disponíveis.
          </Text>
        </View>

        {/* CVV */}
        <View style={styles.cardCvv}>
          <View style={styles.topoCvv}>
            <View style={styles.iconeCvv}>
              <Text style={styles.emojiCvv}>💛</Text>
            </View>

            <View style={styles.infoCvv}>
              <Text style={styles.tituloCvv}>
                CVV
              </Text>
              <Text style={styles.subtituloCvv}>
                Centro de Valorização da Vida
              </Text>
            </View>
          </View>

          <View style={styles.seloCvv}>
            <Text style={styles.textoSeloCvv}>
              Atendimento gratuito e sigiloso
            </Text>
          </View>

          <Text style={styles.descricaoCvv}>
            Apoio emocional para pessoas que precisam conversar. O atendimento telefônico pelo número 188 funciona 24 horas.
          </Text>

          <View style={styles.botoesCvv}>
            <TouchableOpacity
              style={styles.botaoLigarCvv}
              onPress={() => fazerLigacao('188')}
              activeOpacity={0.8}
            >
              <Text style={styles.textoBotaoLigar}>
                📞 Ligar 188
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoChatCvv}
              onPress={() => abrirLink('https://www.cvv.org.br/chat/')}
              activeOpacity={0.8}
            >
              <Text style={styles.textoBotaoChat}>
                💬 Abrir Chat
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* EMERGÊNCIAS */}
        <View style={styles.card}>
          <View style={styles.cabecalhoCard}>
            <View style={[styles.iconeContainer, { backgroundColor: '#FCE8E8' }]}>
              <Text style={styles.iconeCard}>🚨</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardTitulo}>
                Emergências de Saúde
              </Text>
              <Text style={styles.cardSubtitulo}>
                Atendimento de emergência
              </Text>
            </View>
          </View>

          <Text style={styles.cardDescricao}>
            Em situações de emergência médica, procure atendimento imediatamente.
          </Text>

          <TouchableOpacity
            style={styles.itemEmergencia}
            onPress={() => fazerLigacao('192')}
            activeOpacity={0.7}
          >
            <View style={styles.infoEmergencia}>
              <Text style={styles.nomeEmergencia}>
                SAMU
              </Text>
              <Text style={styles.descEmergencia}>
                Serviço de Atendimento Móvel de Urgência
              </Text>
              <Text style={styles.numeroEmergencia}>
                Ligue 192
              </Text>
            </View>

            <Text style={styles.iconeAcao}>📞</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.itemEmergencia}
            onPress={() => fazerLigacao('193')}
            activeOpacity={0.7}
          >
            <View style={styles.infoEmergencia}>
              <Text style={styles.nomeEmergencia}>
                Corpo de Bombeiros
              </Text>
              <Text style={styles.descEmergencia}>
                Atendimento de emergência
              </Text>
              <Text style={styles.numeroEmergencia}>
                Ligue 193
              </Text>
            </View>

            <Text style={styles.iconeAcao}>📞</Text>
          </TouchableOpacity>
        </View>

        {/* APOIO DIGITAL */}
        <View style={styles.card}>
          <View style={styles.cabecalhoCard}>
            <View style={[styles.iconeContainer, { backgroundColor: '#E3EFFB' }]}>
              <Text style={styles.iconeCard}>💬</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardTitulo}>
                Apoio Digital
              </Text>
              <Text style={styles.cardSubtitulo}>
                Converse e encontre acolhimento
              </Text>
            </View>
          </View>

          <Text style={styles.cardDescricao}>
            Conheça plataformas que oferecem escuta e apoio emocional.
          </Text>

          <TouchableOpacity
            style={styles.itemPlataforma}
            onPress={() => abrirLink('https://www.podefalar.org.br/')}
            activeOpacity={0.8}
          >
            <View style={styles.infoPlataforma}>
              <Text style={styles.nomePlataforma}>
                🌐 Pode Falar (UNICEF)
              </Text>
              <Text style={styles.descPlataforma}>
                Canal de ajuda e acolhimento voltado a adolescentes e jovens.
              </Text>
              <Text style={styles.linkPlataforma}>
                Acessar plataforma →
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* SUS */}
        <View style={styles.card}>
          <View style={styles.cabecalhoCard}>
            <View style={[styles.iconeContainer, { backgroundColor: '#E3F1EB' }]}>
              <Text style={styles.iconeCard}>🏥</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardTitulo}>
                Atendimento pelo SUS
              </Text>
              <Text style={styles.cardSubtitulo}>
                Acolhimento presencial
              </Text>
            </View>
          </View>

          <Text style={styles.cardDescricao}>
            O Sistema Único de Saúde oferece atendimento em saúde mental por meio de diferentes unidades.
          </Text>

          <View style={styles.infoSus}>
            <Text style={styles.nomeSus}>
              CAPS
            </Text>
            <Text style={styles.descSus}>
              Centros de Atenção Psicossocial: oferecem atendimento especializado em saúde mental.
            </Text>
          </View>

          <View style={styles.infoSus}>
            <Text style={styles.nomeSus}>
              UBS
            </Text>
            <Text style={styles.descSus}>
              Unidades Básicas de Saúde: são uma porta de entrada para buscar orientação e atendimento.
            </Text>
          </View>
        </View>

        {/* REDE DE APOIO */}
        <View style={styles.card}>
          <View style={styles.cabecalhoCard}>
            <View style={[styles.iconeContainer, { backgroundColor: '#FFF0DF' }]}>
              <Text style={styles.iconeCard}>👥</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardTitulo}>
                Rede de Confiança
              </Text>
              <Text style={styles.cardSubtitulo}>
                Pessoas que podem ajudar
              </Text>
            </View>
          </View>

          <Text style={styles.cardDescricao}>
            Conversar com alguém de confiança pode ser um primeiro passo para receber apoio.
          </Text>

          <TouchableOpacity
            style={styles.botaoRedePessoal}
            onPress={() => setModalContatoVisivel(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoRede}>
              💡 Como pedir ajuda?
            </Text>
            <Text style={styles.setaRede}>›</Text>
          </TouchableOpacity>
        </View>

        {/* RODAPÉ */}
        <View style={styles.rodape}>
          <Text style={styles.rodapeIcone}>💚</Text>
          <Text style={styles.rodapeTexto}>
            Pedir ajuda também é um ato de cuidado.
          </Text>
          <Text style={styles.rodapeSubtexto}>
            AXON • Seu bem-estar importa
          </Text>
        </View>

      </ScrollView>

      {/* MODAL */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalContatoVisivel}
        onRequestClose={() => setModalContatoVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <View style={styles.modalIconContainer}>
              <Text style={styles.modalIcone}>🤝</Text>
            </View>

            <Text style={styles.modalTitulo}>
              Como pedir ajuda?
            </Text>

            <Text style={styles.modalTexto}>
              Você não precisa explicar tudo o que está sentindo. Pode começar com uma mensagem simples:
            </Text>

            <View style={styles.caixaExemploMensagem}>
              <Text style={styles.textoExemplo}>
                "Estou passando por um momento difícil agora. Você pode conversar comigo por alguns minutos?"
              </Text>
            </View>

            <Text style={styles.dicaModal}>
              Escolha alguém em quem confia e fale no seu próprio ritmo.
            </Text>

            <Pressable
              style={styles.botaoFecharModal}
              onPress={() => setModalContatoVisivel(false)}
            >
              <Text style={styles.textoFecharModal}>
                Entendi
              </Text>
            </Pressable>

          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F6',
  },

  scrollArea: {
    flex: 1,
    width: '100%',
  },

  scrollConteudo: {
    padding: 20,
    paddingBottom: 45,
  },

  botaoVoltar: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 25,
    elevation: 2,
  },

  textoBotaoVoltar: {
    fontSize: 14,
    fontWeight: '700',
    color: '#54776B',
  },

  cabecalho: {
    marginBottom: 23,
  },

  etiqueta: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#719F91',
    marginBottom: 10,
  },

  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#354C46',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 14,
    color: '#788A84',
    lineHeight: 22,
  },

  cardCvv: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 19,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#F2E7C9',
    elevation: 4,
    shadowColor: '#526D64',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 7,
  },

  topoCvv: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  iconeCvv: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#FFF4D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  emojiCvv: {
    fontSize: 28,
  },

  infoCvv: {
    flex: 1,
  },

  tituloCvv: {
    fontSize: 22,
    fontWeight: '800',
    color: '#8C7135',
  },

  subtituloCvv: {
    fontSize: 12,
    color: '#A28D60',
    marginTop: 3,
  },

  seloCvv: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF4D9',
    paddingVertical: 6,
    paddingHorizontal: 11,
    borderRadius: 20,
    marginBottom: 12,
  },

  textoSeloCvv: {
    fontSize: 11,
    color: '#987B36',
    fontWeight: '700',
  },

  descricaoCvv: {
    fontSize: 13,
    color: '#687A72',
    lineHeight: 20,
    marginBottom: 17,
  },

  botoesCvv: {
    flexDirection: 'row',
    gap: 10,
  },

  botaoLigarCvv: {
    flex: 1,
    backgroundColor: '#9BC6B8',
    paddingVertical: 14,
    borderRadius: 13,
    alignItems: 'center',
  },

  textoBotaoLigar: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  botaoChatCvv: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#9BC6B8',
    paddingVertical: 14,
    borderRadius: 13,
    alignItems: 'center',
  },

  textoBotaoChat: {
    color: '#527C6D',
    fontSize: 14,
    fontWeight: '800',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 17,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E8EFEB',
    elevation: 3,
    shadowColor: '#526D64',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },

  cabecalhoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  iconeContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  iconeCard: {
    fontSize: 25,
  },

  infoCard: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#40564F',
    marginBottom: 4,
  },

  cardSubtitulo: {
    fontSize: 12,
    color: '#87958F',
  },

  cardDescricao: {
    fontSize: 13,
    color: '#687A72',
    lineHeight: 20,
    marginBottom: 13,
  },

  itemEmergencia: {
    backgroundColor: '#FFF5F5',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
    borderWidth: 1,
    borderColor: '#F6E5E5',
  },

  infoEmergencia: {
    flex: 1,
  },

  nomeEmergencia: {
    fontSize: 14,
    fontWeight: '800',
    color: '#A84F4F',
  },

  descEmergencia: {
    fontSize: 11,
    color: '#8D7777',
    marginTop: 4,
  },

  numeroEmergencia: {
    fontSize: 13,
    color: '#C45E5E',
    fontWeight: '800',
    marginTop: 6,
  },

  iconeAcao: {
    fontSize: 23,
    marginLeft: 10,
  },

  itemPlataforma: {
    backgroundColor: '#F1F6FC',
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E1EAF5',
  },

  infoPlataforma: {
    flex: 1,
  },

  nomePlataforma: {
    fontSize: 15,
    fontWeight: '800',
    color: '#496D91',
    marginBottom: 7,
  },

  descPlataforma: {
    fontSize: 12,
    color: '#718397',
    lineHeight: 19,
  },

  linkPlataforma: {
    fontSize: 12,
    color: '#547C9F',
    fontWeight: '800',
    marginTop: 10,
  },

  infoSus: {
    backgroundColor: '#F0F7F3',
    padding: 14,
    borderRadius: 13,
    marginBottom: 9,
  },

  nomeSus: {
    fontSize: 14,
    fontWeight: '800',
    color: '#527C6D',
    marginBottom: 5,
  },

  descSus: {
    fontSize: 12,
    color: '#718078',
    lineHeight: 19,
  },

  botaoRedePessoal: {
    backgroundColor: '#FFF4E8',
    padding: 14,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  textoBotaoRede: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9A7048',
  },

  setaRede: {
    fontSize: 24,
    color: '#B58A5D',
  },

  rodape: {
    alignItems: 'center',
    paddingVertical: 25,
  },

  rodapeIcone: {
    fontSize: 27,
    marginBottom: 8,
  },

  rodapeTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: '#54776B',
    textAlign: 'center',
  },

  rodapeSubtexto: {
    fontSize: 11,
    color: '#9AA9A2',
    marginTop: 6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(35, 55, 47, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 24,
    width: '100%',
    maxWidth: 450,
    alignItems: 'center',
    elevation: 8,
  },

  modalIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#E3F1EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  modalIcone: {
    fontSize: 35,
  },

  modalTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: '#426B5C',
    marginBottom: 10,
    textAlign: 'center',
  },

  modalTexto: {
    fontSize: 13,
    color: '#718078',
    textAlign: 'center',
    marginBottom: 17,
    lineHeight: 21,
  },

  caixaExemploMensagem: {
    backgroundColor: '#EAF3EF',
    padding: 17,
    borderRadius: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#9BC6B8',
    width: '100%',
    marginBottom: 13,
  },

  textoExemplo: {
    fontSize: 13,
    color: '#527064',
    fontStyle: 'italic',
    lineHeight: 21,
  },

  dicaModal: {
    fontSize: 12,
    color: '#87958F',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 19,
  },

  botaoFecharModal: {
    backgroundColor: '#9BC6B8',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 13,
    width: '100%',
    alignItems: 'center',
  },

  textoFecharModal: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
