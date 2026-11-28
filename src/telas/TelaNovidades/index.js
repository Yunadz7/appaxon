
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function TelaNovidades({ navigation }) {

  const topicos = [
    {
      id: 'dicas',
      titulo: 'Dicas de Bem-Estar',
      descricao: 'Cuide da sua saúde e do seu bem-estar',
      icone: '💡',
      cor: '#DCEFD8',
      tela: 'TelaDicas',
    },
    {
      id: 'apoio',
      titulo: 'Canais de Apoio',
      descricao: 'Encontre ajuda quando precisar',
      icone: '🆘',
      cor: '#D2EFF2',
      tela: 'TelaApoio',
    },
    {
      id: 'novidades',
      titulo: 'Novidades do App',
      descricao: 'Confira as atualizações do AXON',
      icone: '🆕',
      cor: '#E3DDF7',
      tela: 'TelaInfoNovidades',
    },
    {
      id: 'motivacao',
      titulo: 'Frase do Dia',
      descricao: 'Uma mensagem para inspirar você',
      icone: '✨',
      cor: '#FCE4EC',
      tela: 'TelaMotivacao',
    },
    {
      id: 'ajuda',
      titulo: 'Como Usar',
      descricao: 'Aprenda a utilizar o aplicativo',
      icone: '❓',
      cor: '#FFF2D6',
      tela: 'TelaComoUsar',
    },
  ];

  return (
    <ImageBackground
      source={require('../../../assets/img_fundo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.cabecalho}>
          <Text style={styles.etiqueta}>AXON • INFORMAÇÕES</Text>

          <Text style={styles.titulo}>
            Informativos & Dicas
          </Text>

          <Text style={styles.subtitulo}>
            Encontre conteúdos para cuidar de você e aproveitar melhor o aplicativo.
          </Text>
        </View>

        <View style={styles.secao}>
          <Text style={styles.tituloSecao}>
            Explore as categorias
          </Text>

          <Text style={styles.descricaoSecao}>
            Escolha um assunto para continuar:
          </Text>
        </View>

        <View style={styles.lista}>
          {topicos.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => navigation.navigate(item.tela)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.iconeContainer,
                  { backgroundColor: item.cor },
                ]}
              >
                <Text style={styles.icone}>
                  {item.icone}
                </Text>
              </View>

              <View style={styles.conteudoCard}>
                <Text style={styles.textoCard}>
                  {item.titulo}
                </Text>

                <Text style={styles.descricaoCard}>
                  {item.descricao}
                </Text>
              </View>

              <Text style={styles.seta}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Tela1')}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotao}>
            ← Voltar para Home
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  scroll: {
    paddingBottom: 45,
  },

  cabecalho: {
    paddingHorizontal: 25,
    marginTop: 65,
    marginBottom: 30,
  },

  etiqueta: {
    color: '#719F91',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 12,
  },

  titulo: {
    fontSize: 29,
    color: '#354C46',
    fontWeight: '800',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 15,
    color: '#687C76',
    lineHeight: 23,
  },

  secao: {
    paddingHorizontal: 25,
    marginBottom: 15,
  },

  tituloSecao: {
    fontSize: 19,
    fontWeight: '800',
    color: '#354C46',
  },

  descricaoSecao: {
    fontSize: 13,
    color: '#788A84',
    marginTop: 5,
  },

  lista: {
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#526D64',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 4,
  },

  iconeContainer: {
    width: 55,
    height: 55,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icone: {
    fontSize: 26,
  },

  conteudoCard: {
    flex: 1,
    marginLeft: 14,
  },

  textoCard: {
    fontSize: 16,
    fontWeight: '700',
    color: '#40564F',
    marginBottom: 5,
  },

  descricaoCard: {
    fontSize: 12,
    color: '#87958F',
    lineHeight: 17,
  },

  seta: {
    fontSize: 29,
    color: '#9BC6B8',
    fontWeight: '600',
    marginLeft: 8,
  },

  botao: {
    backgroundColor: '#9BC6B8',
    paddingVertical: 16,
    paddingHorizontal: 25,
    borderRadius: 18,
    alignItems: 'center',
    width: '85%',
    alignSelf: 'center',
    marginTop: 20,
    elevation: 3,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
