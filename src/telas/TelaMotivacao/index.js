
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Share,
  Keyboard,
} from 'react-native';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';

export default function TelaMotivacao({ navigation }) {
  const bancoFrases = {
    ansioso: [
      'Você não precisa resolver tudo neste momento. Permita-se ir com calma.',
      'Respire naturalmente e concentre sua atenção no que está ao seu alcance agora.',
      'Um momento difícil não define o restante do seu dia.',
    ],
    cansado: [
      'Você não precisa carregar tudo de uma vez. Respeite o seu ritmo.',
      'Fazer uma pausa também é uma forma de cuidar de si.',
      'Hoje, permita-se fazer o possível, sem exigir perfeição.',
    ],
    inseguro: [
      'Erros e pausas não diminuem o seu valor.',
      'Você merece tratar a si mesmo com paciência e respeito.',
      'Não precisa ter todas as respostas para continuar avançando.',
    ],
    foco: [
      'Traga sua atenção de volta para o momento presente.',
      'Um pequeno passo de cada vez também é progresso.',
      'Concentre-se no que você pode fazer agora.',
    ],
  };

  const [categoriaAtiva, setCategoriaAtiva] = useState('ansioso');
  const [indiceFrase, setIndiceFrase] = useState(0);
  const [passosRespiracao, setPassosRespiracao] = useState(0);

  const [afirmacaoPessoal, setAfirmacaoPessoal] = useState('');
  const [afirmacaoSalva, setAfirmacaoSalva] = useState(null);

  const proximaFrase = () => {
    const lista = bancoFrases[categoriaAtiva];
    const proximo = (indiceFrase + 1) % lista.length;

    setIndiceFrase(proximo);
    setPassosRespiracao(0);
  };

  const trocarCategoria = (cat) => {
    setCategoriaAtiva(cat);
    setIndiceFrase(0);
    setPassosRespiracao(0);
  };

  const partilhar = async () => {
    try {
      await Share.share({
        message: `"${bancoFrases[categoriaAtiva][indiceFrase]}" — AXON`,
      });
    } catch (e) {
      console.log(e);
    }
  };

  const salvarAfirmacao = () => {
    if (afirmacaoPessoal.trim() !== '') {
      setAfirmacaoSalva(afirmacaoPessoal.trim());
      setAfirmacaoPessoal('');
      Keyboard.dismiss();
    }
  };

  const fraseAtual = bancoFrases[categoriaAtiva][indiceFrase];

  const categorias = [
    { key: 'ansioso', label: '😰 Ansioso' },
    { key: 'cansado', label: '😴 Cansado' },
    { key: 'inseguro', label: '💙 Inseguro' },
    { key: 'foco', label: '🧘 Foco' },
  ];

  const textosRespiracao = [
    '🫁 Toque aqui para começar uma pausa de respiração',
    '1. Inspire suavemente, sem forçar.',
    '2. Solte o ar devagar, no seu próprio ritmo.',
    '✨ Muito bem! Continue no seu ritmo.',
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÃO VOLTAR */}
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

          <Text style={styles.titulo}>
            Lembretes & Afirmações
          </Text>

          <Text style={styles.subtitulo}>
            Escolha como está se sentindo e encontre uma mensagem
            para acompanhar o seu dia.
          </Text>
        </View>

        {/* ESTADO EMOCIONAL */}
        <Text style={styles.tituloSecao}>
          Como você está se sentindo?
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.containerMoods}
          contentContainerStyle={styles.conteudoMoods}
        >
          {categorias.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.chipMood,
                categoriaAtiva === item.key && styles.chipMoodAtivo,
              ]}
              onPress={() => trocarCategoria(item.key)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.textoChipMood,
                  categoriaAtiva === item.key &&
                    styles.textoChipMoodAtivo,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* FRASE PRINCIPAL */}
        <View style={styles.cardFrase}>
          <View style={styles.topoFrase}>
            <View style={styles.iconeFrase}>
              <Text style={styles.iconeFraseTexto}>♡</Text>
            </View>

            <Text style={styles.rotuloFrase}>
              UMA MENSAGEM PARA VOCÊ
            </Text>
          </View>

          <Text style={styles.simboloAspas}>“</Text>

          <Text style={styles.textoFrasePrincipal}>
            {fraseAtual}
          </Text>

          {/* RESPIRAÇÃO */}
          <TouchableOpacity
            style={styles.caixaRespiracao}
            onPress={() =>
              setPassosRespiracao((prev) =>
                prev < 3 ? prev + 1 : 0
              )
            }
            activeOpacity={0.8}
          >
            <Text style={styles.iconeRespiracao}>🫁</Text>

            <Text style={styles.textoRespiracao}>
              {textosRespiracao[passosRespiracao]}
            </Text>

            <Text style={styles.indicacaoRespiracao}>
              Toque para avançar
            </Text>
          </TouchableOpacity>

          {/* AÇÕES */}
          <View style={styles.gridAcoes}>
            <TouchableOpacity
              style={styles.botaoAcaoSecundario}
              onPress={partilhar}
              activeOpacity={0.75}
            >
              <Text style={styles.textoAcaoSecundario}>
                ↗ Partilhar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoAcaoPrincipal}
              onPress={proximaFrase}
              activeOpacity={0.8}
            >
              <Text style={styles.textoAcaoPrincipal}>
                Nova frase ✦
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* AFIRMAÇÃO PESSOAL */}
        <View style={styles.cardAfirmacao}>
          <View style={styles.tituloComIcone}>
            <View style={styles.iconeAfirmacao}>
              <Text style={styles.iconeAfirmacaoTexto}>✎</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.tituloAfirmacao}>
                Meu lembrete pessoal
              </Text>
              <Text style={styles.descAfirmacao}>
                Escreva algo que gostaria de lembrar hoje.
              </Text>
            </View>
          </View>

          <TextInput
            style={styles.inputAfirmacao}
            placeholder="Ex: Vou respeitar meu próprio tempo..."
            placeholderTextColor="#91A49A"
            value={afirmacaoPessoal}
            onChangeText={setAfirmacaoPessoal}
            multiline
            maxLength={250}
          />

          <TouchableOpacity
            style={styles.botaoSalvarAfirmacao}
            onPress={salvarAfirmacao}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotaoSalvar}>
              Guardar afirmação
            </Text>
          </TouchableOpacity>

          {afirmacaoSalva && (
            <View style={styles.caixaAfirmacaoSalva}>
              <Text style={styles.tituloSalvo}>
                ✨ Sua afirmação
              </Text>

              <Text style={styles.textoSalvo}>
                "{afirmacaoSalva}"
              </Text>
            </View>
          )}
        </View>

        {/* INFORMAÇÃO */}
        <View style={styles.cardInfo}>
          <View style={styles.topoInfo}>
            <Text style={styles.iconeInfo}>ⓘ</Text>
            <Text style={styles.tituloInfo}>
              Um momento de autocuidado
            </Text>
          </View>

          <Text style={styles.textoInfo}>
            Frases acolhedoras e pequenos momentos de reflexão
            podem ajudar você a reconhecer seus sentimentos e
            organizar seus pensamentos. Não existe uma maneira
            única de se sentir bem: respeite seu próprio ritmo.
          </Text>
        </View>

        <Text style={styles.rodape}>
          AXON • Tecnologia e cuidado em um só lugar
        </Text>
      </ScrollView>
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

  tituloSecao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 12,
  },

  containerMoods: {
    marginBottom: 20,
    flexGrow: 0,
  },

  conteudoMoods: {
    paddingBottom: 3,
  },

  chipMood: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 13,
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#E3ECE7',
  },

  chipMoodAtivo: {
    backgroundColor: VERDE,
    borderColor: VERDE,
  },

  textoChipMood: {
    fontSize: 12,
    fontWeight: '600',
    color: '#63766C',
  },

  textoChipMoodAtivo: {
    color: '#FFFFFF',
  },

  cardFrase: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#E8EFEB',
    elevation: 3,
    shadowColor: '#526D60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },

  topoFrase: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  iconeFrase: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  iconeFraseTexto: {
    fontSize: 22,
    color: VERDE_ESCURO,
  },

  rotuloFrase: {
    fontSize: 10,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    letterSpacing: 0.8,
  },

  simboloAspas: {
    fontSize: 43,
    color: VERDE,
    fontWeight: 'bold',
    lineHeight: 39,
  },

  textoFrasePrincipal: {
    fontSize: 17,
    fontWeight: '600',
    color: '#344B42',
    lineHeight: 26,
    marginBottom: 20,
  },

  caixaRespiracao: {
    backgroundColor: '#EDF5F1',
    padding: 14,
    borderRadius: 13,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#DCEAE3',
  },

  iconeRespiracao: {
    fontSize: 23,
    marginBottom: 6,
  },

  textoRespiracao: {
    fontSize: 12,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    textAlign: 'center',
    lineHeight: 19,
  },

  indicacaoRespiracao: {
    fontSize: 10,
    color: '#82958B',
    marginTop: 6,
  },

  gridAcoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  botaoAcaoSecundario: {
    backgroundColor: '#F1F5F3',
    paddingVertical: 13,
    borderRadius: 11,
    flex: 0.9,
    alignItems: 'center',
  },

  textoAcaoSecundario: {
    fontSize: 12,
    fontWeight: '600',
    color: '#526D60',
  },

  botaoAcaoPrincipal: {
    backgroundColor: VERDE,
    paddingVertical: 13,
    borderRadius: 11,
    flex: 1.1,
    alignItems: 'center',
  },

  textoAcaoPrincipal: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  cardAfirmacao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#E8EFEB',
    elevation: 2,
    shadowColor: '#526D60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  tituloComIcone: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  iconeAfirmacao: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  iconeAfirmacaoTexto: {
    fontSize: 23,
    color: VERDE_ESCURO,
  },

  tituloAfirmacao: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 4,
  },

  descAfirmacao: {
    fontSize: 11,
    color: '#84958C',
    lineHeight: 16,
  },

  inputAfirmacao: {
    backgroundColor: '#F5F9F7',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 13,
    color: '#344B42',
    borderWidth: 1,
    borderColor: '#E0EBE5',
    marginBottom: 12,
    minHeight: 75,
    textAlignVertical: 'top',
  },

  botaoSalvarAfirmacao: {
    backgroundColor: VERDE,
    paddingVertical: 13,
    borderRadius: 11,
    alignItems: 'center',
  },

  textoBotaoSalvar: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  caixaAfirmacaoSalva: {
    marginTop: 15,
    backgroundColor: '#EDF5F1',
    padding: 14,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: VERDE,
  },

  tituloSalvo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    marginBottom: 7,
  },

  textoSalvo: {
    fontSize: 13,
    color: '#526D60',
    fontStyle: 'italic',
    lineHeight: 20,
  },

  cardInfo: {
    backgroundColor: '#EAF3EF',
    borderRadius: 17,
    padding: 17,
    borderWidth: 1,
    borderColor: '#DCEAE3',
  },

  topoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },

  iconeInfo: {
    fontSize: 19,
    color: VERDE_ESCURO,
    marginRight: 8,
  },

  tituloInfo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3D5C4E',
  },

  textoInfo: {
    fontSize: 12,
    color: '#61766B',
    lineHeight: 20,
  },

  rodape: {
    textAlign: 'center',
    color: '#A0B0A7',
    fontSize: 11,
    marginTop: 25,
  },
});
