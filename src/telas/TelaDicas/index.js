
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

export default function TelaDicas({ navigation }) {
  const [secaoAtiva, setSecaoAtiva] = useState(null);
  const [modalSosVisivel, setModalSosVisivel] = useState(false);

  const toggleSecao = (id) => {
    setSecaoAtiva((atual) => (atual === id ? null : id));
  };

  const secoes = [
    {
      id: 1,
      icone: '🫁',
      titulo: 'Técnicas de Respiração Guiada',
      descricao: 'Exercícios de respiração para ajudar a relaxar e desacelerar.',
      conteudo: (
        <>
          <Text style={styles.subtopico}>🔹 Respiração 4-7-8</Text>
          <Text style={styles.passo}>1. Inspire pelo nariz durante 4 segundos.</Text>
          <Text style={styles.passo}>2. Retenha o ar por 7 segundos, apenas se for confortável.</Text>
          <Text style={styles.passo}>3. Solte o ar suavemente por 8 segundos.</Text>

          <View style={styles.divisor} />

          <Text style={styles.subtopico}>🔹 Respiração Quadrada</Text>
          <Text style={styles.passo}>
            Inspire por 4 segundos, faça uma pausa confortável, expire lentamente e repita no seu ritmo.
          </Text>

          <Text style={styles.aviso}>
            Não force a respiração nem prenda o ar se isso causar desconforto. Volte a respirar naturalmente.
          </Text>
        </>
      ),
      botao: 'Ver Exercícios',
      fechar: 'Recolher Exercícios',
    },
    {
      id: 2,
      icone: '🧘',
      titulo: 'Ancoragem Sensorial',
      descricao: 'A técnica 5-4-3-2-1 ajuda a direcionar sua atenção ao ambiente.',
      conteudo: (
        <>
          <Text style={styles.passo}>👀 5 coisas que você consegue ver.</Text>
          <Text style={styles.passo}>✋ 4 coisas que você consegue tocar.</Text>
          <Text style={styles.passo}>🎧 3 sons que consegue escutar.</Text>
          <Text style={styles.passo}>👃 2 cheiros que consegue identificar.</Text>
          <Text style={styles.passo}>👅 1 sabor que consegue perceber.</Text>
        </>
      ),
      botao: 'Iniciar Ancoragem',
      fechar: 'Recolher Ancoragem',
    },
    {
      id: 3,
      icone: '🧠',
      titulo: 'O que acontece com o corpo na ansiedade?',
      descricao: 'Entenda algumas reações físicas que podem acompanhar momentos de ansiedade.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            • Por que o BPM sobe? Situações de estresse podem ativar o sistema nervoso e aumentar os batimentos cardíacos.
          </Text>
          <Text style={styles.bullet}>
            • Por que a SpO2 pode permanecer normal? A ansiedade pode alterar o ritmo da respiração mesmo quando a oxigenação está dentro da faixa habitual.
          </Text>
          <Text style={styles.bullet}>
            • Mãos frias: o estresse pode alterar temporariamente a circulação nas extremidades.
          </Text>
          <Text style={styles.aviso}>
            Os dados do dispositivo não identificam nem diagnosticam uma crise de ansiedade. Procure avaliação profissional quando necessário.
          </Text>
        </>
      ),
      botao: 'Ler Explicação',
      fechar: 'Ocultar Explicação',
    },
    {
      id: 4,
      icone: '💤',
      titulo: 'Qualidade do Sono',
      descricao: 'Conheça a relação entre descanso, disposição e bem-estar.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            • Sono e disposição: noites mal dormidas podem afetar o humor e a concentração.
          </Text>
          <Text style={styles.bullet}>
            • Telas antes de dormir: tente reduzir o uso do celular próximo ao horário de descanso.
          </Text>
          <Text style={styles.bullet}>
            • Rotina de desconexão: reserve alguns minutos para atividades tranquilas antes de dormir.
          </Text>
        </>
      ),
      botao: 'Ver Dicas de Sono',
      fechar: 'Ocultar Dicas',
    },
    {
      id: 5,
      icone: '☕',
      titulo: 'Café, Energéticos e Estimulantes',
      descricao: 'Saiba como alguns hábitos podem influenciar seu corpo.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            ⚡ Cafeína: pode aumentar a agitação e os batimentos cardíacos em algumas pessoas.
          </Text>
          <Text style={styles.bullet}>
            💧 Hidratação: beber água regularmente ajuda a manter o funcionamento do organismo.
          </Text>
          <Text style={styles.bullet}>
            🍎 Alimentação: manter refeições regulares contribui para o bem-estar.
          </Text>
        </>
      ),
      botao: 'Ver Informações',
      fechar: 'Ocultar Informações',
    },
    {
      id: 6,
      icone: '🏃',
      titulo: 'Exercício Físico e Ansiedade',
      descricao: 'Entenda como a atividade física pode influenciar os batimentos cardíacos.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            🚴 Exercício: os batimentos aumentam naturalmente durante o esforço físico.
          </Text>
          <Text style={styles.bullet}>
            😰 Ansiedade: pode provocar aumento dos batimentos mesmo sem atividade física.
          </Text>
          <Text style={styles.bullet}>
            💡 Dica AXON: observe também como você está se sentindo, sem depender apenas dos números do sensor.
          </Text>
        </>
      ),
      botao: 'Ver Comparativo',
      fechar: 'Ocultar Comparativo',
    },
    {
      id: 7,
      icone: '🧊',
      titulo: 'Conforto e Regulação Emocional',
      descricao: 'Pequenas ações que podem ajudar você a se sentir mais confortável.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            💧 Água: mantenha-se hidratado ao longo do dia.
          </Text>
          <Text style={styles.bullet}>
            🎧 Sons tranquilos: músicas suaves e sons da natureza podem ajudar a criar um ambiente relaxante.
          </Text>
          <Text style={styles.bullet}>
            🖐️ Acolhimento: coloque as mãos sobre o colo e procure uma posição confortável.
          </Text>
        </>
      ),
      botao: 'Ver Dicas',
      fechar: 'Recolher Dicas',
    },
    {
      id: 8,
      icone: '⚠️',
      titulo: 'Cuidados em Momentos Difíceis',
      descricao: 'Veja algumas atitudes que podem ajudar quando você estiver desconfortável.',
      conteudo: (
        <>
          <Text style={styles.bullet}>
            • Não force a respiração. Procure respirar naturalmente e no seu próprio ritmo.
          </Text>
          <Text style={styles.bullet}>
            • Evite verificar os números do dispositivo repetidamente se isso aumentar sua preocupação.
          </Text>
          <Text style={styles.bullet}>
            • Procure alguém de confiança ou um profissional de saúde se precisar de apoio.
          </Text>
        </>
      ),
      botao: 'Ver Orientações',
      fechar: 'Recolher Orientações',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.navigate('TelaNovidades')}
          activeOpacity={0.7}
        >
          <Text style={styles.textoVoltar}>← Voltar para Informativos</Text>
        </TouchableOpacity>

        <View style={styles.cabecalho}>
          <Text style={styles.etiqueta}>AXON • BEM-ESTAR</Text>

          <Text style={styles.titulo}>
            💡 Dicas e Apoio Emocional
          </Text>

          <Text style={styles.subtitulo}>
            Encontre orientações e atividades para cuidar do seu bem-estar emocional.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoSos}
          onPress={() => setModalSosVisivel(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.iconeSos}>🌱</Text>
          <View style={styles.conteudoSos}>
            <Text style={styles.textoBotaoSos}>
              Preciso de um momento
            </Text>
            <Text style={styles.subtextoSos}>
              Acesse orientações de acolhimento
            </Text>
          </View>
          <Text style={styles.setaSos}>›</Text>
        </TouchableOpacity>

        <View style={styles.secaoCabecalho}>
          <Text style={styles.tituloSecao}>Explore os conteúdos</Text>
          <Text style={styles.descricaoSecao}>
            Toque em uma categoria para conhecer mais.
          </Text>
        </View>

        {secoes.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cabecalhoCard}>
              <View style={styles.iconeContainer}>
                <Text style={styles.iconeCard}>{item.icone}</Text>
              </View>

              <View style={styles.infoCard}>
                <Text style={styles.cardTitulo}>{item.titulo}</Text>
                <Text style={styles.cardDescricao}>{item.descricao}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.botaoAcao,
                secaoAtiva === item.id && styles.botaoAcaoAtivo,
              ]}
              onPress={() => toggleSecao(item.id)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.textoBotao,
                  secaoAtiva === item.id && styles.textoBotaoAtivo,
                ]}
              >
                {secaoAtiva === item.id ? item.fechar : item.botao}
              </Text>

              <Text
                style={[
                  styles.seta,
                  secaoAtiva === item.id && styles.setaAtiva,
                ]}
              >
                {secaoAtiva === item.id ? '−' : '+'}
              </Text>
            </TouchableOpacity>

            {secaoAtiva === item.id && (
              <View style={styles.conteudoExpandido}>
                {item.conteudo}
              </View>
            )}
          </View>
        ))}

        <View style={styles.rodape}>
          <Text style={styles.rodapeIcone}>💚</Text>
          <Text style={styles.rodapeTexto}>
            Cuidar de você também é importante.
          </Text>
          <Text style={styles.rodapeSubtexto}>
            AXON • Seu bem-estar importa
          </Text>
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalSosVisivel}
        onRequestClose={() => setModalSosVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIconContainer}>
              <Text style={styles.modalIcone}>🌱</Text>
            </View>

            <Text style={styles.modalTitulo}>
              Vamos com calma!
            </Text>

            <Text style={styles.modalTexto}>
              Faça uma pausa, procure um lugar confortável e permita-se descansar um pouco. Você não precisa resolver tudo de uma vez.
            </Text>

            <View style={styles.caixaInstrucaoSos}>
              <Text style={styles.textoContador}>
                RESPIRE NO SEU RITMO
              </Text>
              <Text style={styles.textoContadorSub}>
                Inspire e solte o ar suavemente, sem forçar. Se preferir, apenas respire naturalmente.
              </Text>
            </View>

            <Pressable
              style={styles.botaoFecharModal}
              onPress={() => setModalSosVisivel(false)}
            >
              <Text style={styles.textoFecharModal}>
                Fechar
              </Text>
            </Pressable>

            <Text style={styles.avisoModal}>
              Se estiver em perigo ou com sintomas físicos intensos, procure ajuda de um adulto de confiança ou atendimento de saúde.
            </Text>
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

  textoVoltar: {
    fontSize: 14,
    fontWeight: '700',
    color: '#54776B',
  },

  cabecalho: {
    marginBottom: 22,
  },

  etiqueta: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#719F91',
    marginBottom: 10,
  },

  titulo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#354C46',
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 14,
    color: '#788A84',
    lineHeight: 22,
  },

  botaoSos: {
    backgroundColor: '#E3F1EB',
    borderWidth: 1,
    borderColor: '#C4DED2',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },

  iconeSos: {
    fontSize: 30,
    marginRight: 13,
  },

  conteudoSos: {
    flex: 1,
  },

  textoBotaoSos: {
    color: '#426B5C',
    fontSize: 15,
    fontWeight: '800',
  },

  subtextoSos: {
    color: '#718B80',
    fontSize: 12,
    marginTop: 4,
  },

  setaSos: {
    fontSize: 28,
    color: '#719F91',
    fontWeight: '600',
  },

  secaoCabecalho: {
    marginBottom: 15,
  },

  tituloSecao: {
    fontSize: 20,
    fontWeight: '800',
    color: '#354C46',
  },

  descricaoSecao: {
    fontSize: 13,
    color: '#87958F',
    marginTop: 5,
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
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  cabecalhoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  iconeContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E3F1EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  iconeCard: {
    fontSize: 26,
  },

  infoCard: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#40564F',
    marginBottom: 5,
  },

  cardDescricao: {
    fontSize: 12,
    color: '#87958F',
    lineHeight: 18,
  },

  botaoAcao: {
    backgroundColor: '#EAF3EF',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  botaoAcaoAtivo: {
    backgroundColor: '#9BC6B8',
  },

  textoBotao: {
    fontSize: 13,
    fontWeight: '700',
    color: '#527C6D',
  },

  textoBotaoAtivo: {
    color: '#FFFFFF',
  },

  seta: {
    fontSize: 19,
    fontWeight: '700',
    color: '#719F91',
  },

  setaAtiva: {
    color: '#FFFFFF',
  },

  conteudoExpandido: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E8EFEB',
  },

  subtopico: {
    fontSize: 14,
    fontWeight: '800',
    color: '#456B5D',
    marginBottom: 9,
  },

  passo: {
    fontSize: 13,
    color: '#586B64',
    marginBottom: 9,
    lineHeight: 21,
  },

  bullet: {
    fontSize: 13,
    color: '#586B64',
    marginBottom: 11,
    lineHeight: 21,
  },

  aviso: {
    fontSize: 12,
    color: '#788A84',
    marginTop: 10,
    lineHeight: 19,
    fontStyle: 'italic',
  },

  divisor: {
    height: 1,
    backgroundColor: '#E8EFEB',
    marginVertical: 13,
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
    color: '#54776B',
    fontSize: 14,
    fontWeight: '700',
  },

  rodapeSubtexto: {
    color: '#9AA9A2',
    fontSize: 11,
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
    fontSize: 36,
  },

  modalTitulo: {
    fontSize: 23,
    fontWeight: '800',
    color: '#426B5C',
    marginBottom: 10,
    textAlign: 'center',
  },

  modalTexto: {
    fontSize: 14,
    color: '#718078',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },

  caixaInstrucaoSos: {
    backgroundColor: '#EAF3EF',
    padding: 19,
    borderRadius: 17,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },

  textoContador: {
    fontSize: 15,
    fontWeight: '800',
    color: '#527C6D',
    textAlign: 'center',
  },

  textoContadorSub: {
    fontSize: 13,
    color: '#718B80',
    marginTop: 8,
    lineHeight: 20,
    textAlign: 'center',
  },

  botaoFecharModal: {
    backgroundColor: '#9BC6B8',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
  },

  textoFecharModal: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  avisoModal: {
    fontSize: 11,
    color: '#87958F',
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 15,
  },
});
