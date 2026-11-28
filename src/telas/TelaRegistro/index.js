
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

export default function TelaRegistro({ navigation }) {
  const [humor, setHumor] = useState('');
  const [ansiedade, setAnsiedade] = useState('');
  const [energia, setEnergia] = useState('');
  const [medicacao, setMedicacao] = useState('');
  const [observacao, setObservacao] = useState('');

  const salvarRegistro = async () => {
    if (!humor || !ansiedade) {
      Alert.alert('Aviso', 'Preencha os campos principais!');
      return;
    }

    try {
      const response = await fetch(
        'http://localhost/axon_api/cadastrar_registro.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id_usuario: 1,
            emocoes: humor,
            ansiedade,
            energia: energia === 'Alta' ? 3 : energia === 'Média' ? 2 : 1,
            medicacao: medicacao === 'Sim' ? 1 : 0,
            observacoes: observacao,
          }),
        }
      );

      const text = await response.text();
      console.log('Resposta PHP:', text);

      let json;

      try {
        json = JSON.parse(text);
      } catch (e) {
        console.log('Erro JSON:', text);
        Alert.alert('Erro', 'Resposta inválida do servidor');
        return;
      }

      if (json.sucesso) {
        navigation.navigate('Tela1');
      } else {
        Alert.alert('Erro', json.erro || 'Erro ao salvar');
      }
    } catch (erro) {
      console.log(erro);
      Alert.alert('Erro', 'Falha ao conectar com o servidor');
    }
  };

  const opcao = (selecionado, estilo, aoPressionar, conteudo) => (
    <TouchableOpacity
      style={[
        styles.opcao,
        selecionado && styles.opcaoSelecionada,
      ]}
      onPress={aoPressionar}
      activeOpacity={0.75}
    >
      <Text style={styles.emoji}>{conteudo}</Text>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require('../../../assets/img_fundo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cabecalho}>
          <TouchableOpacity
            style={styles.botaoVoltarTopo}
            onPress={() => navigation.navigate('Tela1')}
            activeOpacity={0.7}
          >
            <Text style={styles.textoVoltarTopo}>← Voltar</Text>
          </TouchableOpacity>

          <Text style={styles.titulo}>Registro Diário</Text>

          <Text style={styles.subtitulo}>
            Reserve um momento para observar como você está hoje.
          </Text>
        </View>

        {/* HUMOR */}
        <View style={styles.card}>
          <Text style={styles.label}>Como está se sentindo hoje?</Text>
          <Text style={styles.ajuda}>Escolha a opção que representa seu momento.</Text>

          <View style={styles.opcoesContainer}>
            {opcao(humor === 'Feliz', styles.opcao, () => setHumor('Feliz'), '😄')}
            {opcao(humor === 'Neutro', styles.opcao, () => setHumor('Neutro'), '😐')}
            {opcao(humor === 'Triste', styles.opcao, () => setHumor('Triste'), '😔')}
            {opcao(humor === 'Irritado', styles.opcao, () => setHumor('Irritado'), '😡')}
          </View>

          {humor ? (
            <Text style={styles.selecao}>Selecionado: {humor}</Text>
          ) : null}
        </View>

        {/* ANSIEDADE */}
        <View style={styles.card}>
          <Text style={styles.label}>Nível de ansiedade</Text>
          <Text style={styles.ajuda}>Selecione um valor de 1 a 10.</Text>

          <View style={styles.input}>
            <Picker
              selectedValue={ansiedade}
              onValueChange={(value) => setAnsiedade(value)}
              style={styles.picker}
            >
              <Picker.Item label="Selecione seu nível" value="" />
              {Array.from({ length: 10 }, (_, i) => (
                <Picker.Item
                  key={i}
                  label={`${i + 1}`}
                  value={i + 1}
                />
              ))}
            </Picker>
          </View>
        </View>

        {/* ENERGIA */}
        <View style={styles.card}>
          <Text style={styles.label}>Como está sua energia?</Text>
          <Text style={styles.ajuda}>Escolha a opção correspondente.</Text>

          <View style={styles.opcoesContainer}>
            {opcao(energia === 'Alta', styles.opcao, () => setEnergia('Alta'), '🔋')}
            {opcao(energia === 'Média', styles.opcao, () => setEnergia('Média'), '⚡')}
            {opcao(energia === 'Baixa', styles.opcao, () => setEnergia('Baixa'), '🪫')}
          </View>

          {energia ? (
            <Text style={styles.selecao}>Energia: {energia}</Text>
          ) : null}
        </View>

        {/* MEDICAÇÃO */}
        <View style={styles.card}>
          <Text style={styles.label}>Tomou a medicação?</Text>

          <View style={styles.opcoesContainer}>
            {opcao(medicacao === 'Sim', styles.opcao, () => setMedicacao('Sim'), '💊')}
            {opcao(medicacao === 'Não', styles.opcao, () => setMedicacao('Não'), '❌')}
          </View>

          {medicacao ? (
            <Text style={styles.selecao}>
              Resposta: {medicacao}
            </Text>
          ) : null}
        </View>

        {/* OBSERVAÇÕES */}
        <View style={styles.card}>
          <Text style={styles.label}>Observações</Text>
          <Text style={styles.ajuda}>
            Escreva algo que gostaria de registrar sobre seu dia.
          </Text>

          <TextInput
            style={styles.inputGrande}
            placeholder="Escreva aqui..."
            placeholderTextColor="#929DB2"
            multiline
            numberOfLines={5}
            value={observacao}
            onChangeText={setObservacao}
          />
        </View>

        {/* BOTÕES */}
        <TouchableOpacity
          style={styles.botao}
          onPress={salvarRegistro}
          activeOpacity={0.8}
        >
          <Text style={styles.textoBotao}>Salvar Registro</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.navigate('Tela1')}
          activeOpacity={0.8}
        >
          <Text style={styles.textoVoltar}>Voltar para o Início</Text>
        </TouchableOpacity>

        <View style={styles.espacoFinal} />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 50,
  },

  cabecalho: {
    marginBottom: 22,
  },

  botaoVoltarTopo: {
    alignSelf: 'flex-start',
    backgroundColor: '#DDE4F6',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginBottom: 22,
  },

  textoVoltarTopo: {
    color: '#465779',
    fontSize: 14,
    fontWeight: '600',
  },

  titulo: {
    fontSize: 29,
    color: '#394966',
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 14,
    color: '#697894',
    lineHeight: 21,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 18,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#E0E6F3',
    elevation: 3,
    shadowColor: '#394966',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },

  label: {
    fontSize: 17,
    color: '#394966',
    fontWeight: 'bold',
    marginBottom: 6,
  },

  ajuda: {
    fontSize: 12,
    color: '#8792A9',
    marginBottom: 15,
    lineHeight: 18,
  },

  opcoesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 5,
  },

  opcao: {
    backgroundColor: '#F0F3FA',
    width: 65,
    height: 65,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E6F3',
  },

  opcaoSelecionada: {
    backgroundColor: '#DDE4F6',
    borderColor: '#9AAACB',
    borderWidth: 2,
    transform: [{ scale: 1.05 }],
  },

  emoji: {
    fontSize: 29,
  },

  selecao: {
    textAlign: 'center',
    marginTop: 13,
    color: '#536584',
    fontWeight: '600',
    fontSize: 13,
  },

  input: {
    backgroundColor: '#F7F8FC',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DDE4F6',
    overflow: 'hidden',
  },

  picker: {
    color: '#465779',
    height: 52,
  },

  inputGrande: {
    backgroundColor: '#F7F8FC',
    width: '100%',
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: '#DDE4F6',
    height: 125,
    textAlignVertical: 'top',
    color: '#465779',
    fontSize: 14,
  },

  botao: {
    backgroundColor: '#DDE4F6',
    width: '100%',
    padding: 16,
    borderRadius: 15,
    alignSelf: 'center',
    marginTop: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C5D0E8',
    elevation: 2,
  },

  textoBotao: {
    color: '#394966',
    fontSize: 16,
    fontWeight: 'bold',
  },

  botaoVoltar: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 15,
    borderRadius: 15,
    alignSelf: 'center',
    marginTop: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDE4F6',
  },

  textoVoltar: {
    color: '#536584',
    fontSize: 15,
    fontWeight: '600',
  },

  espacoFinal: {
    height: 20,
  },
});
