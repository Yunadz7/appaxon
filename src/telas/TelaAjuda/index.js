
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Linking,
  Platform,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function TelaAjuda({ navigation }) {
  const [nomeContato, setNomeContato] = useState('');
  const [numeroContato, setNumeroContato] = useState('');
  const [contatos, setContatos] = useState([]);
  const [idUsuario, setIdUsuario] = useState(null);

  useEffect(() => {
    carregarUsuario();
  }, []);

  const carregarUsuario = async () => {
    try {
      const dados = await AsyncStorage.getItem('usuario');

      if (dados) {
        const usuario = JSON.parse(dados);
        setIdUsuario(usuario.id_usuario);
      }
    } catch (erro) {
      console.log('Erro ao carregar usuário:', erro);
    }
  };

  // SALVAR CONTATO NO BANCO
  const salvarContato = async () => {
    if (!nomeContato.trim() || !numeroContato.trim()) {
      Alert.alert('Aviso', 'Preencha todos os campos');
      return;
    }

    if (!idUsuario) {
      Alert.alert('Erro', 'Usuário não identificado');
      return;
    }

    try {
      const response = await fetch(
        'http://localhost/axon_api/salvar_contato.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            id_usuario: idUsuario,
            nome_contato: nomeContato,
            numero: numeroContato,
          }),
        }
      );

      const json = await response.json();

      if (json.sucesso) {
        Alert.alert('Sucesso', json.mensagem);

        const novoContato = {
          id: Date.now(),
          nome: nomeContato.trim(),
          numero: numeroContato.trim(),
        };

        setContatos((prev) => [novoContato, ...prev]);

        setNomeContato('');
        setNumeroContato('');
      } else {
        Alert.alert('Erro', json.mensagem);
      }
    } catch (error) {
      console.log('Erro:', error);
      Alert.alert('Erro', 'Falha na conexão com o servidor');
    }
  };

  // LIGAR PARA O CVV
  function ligarCVV() {
    Linking.openURL('tel:188').catch(() => {
      Alert.alert('Erro', 'Não foi possível iniciar a ligação.');
    });
  }

  // LIGAR PARA CONTATO
  function ligarContato(numero) {
    Linking.openURL(`tel:${numero}`).catch(() => {
      Alert.alert('Erro', 'Não foi possível iniciar a ligação.');
    });
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* CABEÇALHO */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.botaoVoltar}
              onPress={() => navigation.navigate('TelaUsuario')}
            >
              <Ionicons
                name="arrow-back"
                size={22}
                color="#547F70"
              />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Ajuda</Text>

            <View style={styles.headerEspaco} />
          </View>

          {/* INTRODUÇÃO */}
          <View style={styles.intro}>
            <View style={styles.introIcon}>
              <Ionicons
                name="heart-outline"
                size={29}
                color="#547F70"
              />
            </View>

            <Text style={styles.titulo}>
              Estamos aqui para ajudar
            </Text>

            <Text style={styles.subtitulo}>
              Encontre apoio e mantenha seus contatos importantes sempre por perto.
            </Text>
          </View>

          {/* CVV */}
          <View style={styles.cvvCard}>
            <View style={styles.cvvHeader}>
              <View style={styles.cvvIcon}>
                <Ionicons
                  name="call-outline"
                  size={25}
                  color="#FFFFFF"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.cvvTitulo}>CVV</Text>
                <Text style={styles.cvvSubtitulo}>
                  Centro de Valorização da Vida
                </Text>
              </View>

              <View style={styles.disponivel}>
                <View style={styles.pontoVerde} />
                <Text style={styles.disponivelTexto}>24h</Text>
              </View>
            </View>

            <Text style={styles.cvvDescricao}>
              Apoio emocional gratuito e sigiloso.
            </Text>

            <Text style={styles.numeroCVV}>188</Text>

            <TouchableOpacity
              style={styles.botaoCVV}
              onPress={ligarCVV}
              activeOpacity={0.8}
            >
              <Ionicons
                name="call"
                size={18}
                color="#547F70"
              />
              <Text style={styles.textoBotaoCVV}>
                Ligar para o CVV
              </Text>
            </TouchableOpacity>
          </View>

          {/* CONTATO DE EMERGÊNCIA */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIcon}>
                <Ionicons
                  name="person-add-outline"
                  size={22}
                  color="#547F70"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitulo}>
                  Contato de emergência
                </Text>
                <Text style={styles.cardSubtitulo}>
                  Cadastre alguém de confiança
                </Text>
              </View>
            </View>

            <Text style={styles.inputLabel}>Nome do contato</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="person-outline"
                size={19}
                color="#8BA096"
              />

              <TextInput
                style={styles.input}
                placeholder="Digite o nome"
                placeholderTextColor="#A5B0AA"
                value={nomeContato}
                onChangeText={setNomeContato}
              />
            </View>

            <Text style={styles.inputLabel}>Número de telefone</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="call-outline"
                size={19}
                color="#8BA096"
              />

              <TextInput
                style={styles.input}
                placeholder="Digite o número"
                placeholderTextColor="#A5B0AA"
                value={numeroContato}
                onChangeText={setNumeroContato}
                keyboardType="phone-pad"
              />
            </View>

            <TouchableOpacity
              style={styles.botaoSalvar}
              onPress={salvarContato}
              activeOpacity={0.8}
            >
              <Ionicons
                name="save-outline"
                size={19}
                color="#FFFFFF"
              />
              <Text style={styles.textoBotao}>
                Salvar contato
              </Text>
            </TouchableOpacity>
          </View>

          {/* CONTATOS SALVOS */}
          <View style={styles.listaHeader}>
            <View>
              <Text style={styles.listaTitulo}>
                Minha rede de apoio
              </Text>
              <Text style={styles.listaSubtitulo}>
                Contatos adicionados nesta sessão
              </Text>
            </View>

            <View style={styles.contador}>
              <Text style={styles.contadorTexto}>
                {contatos.length}
              </Text>
            </View>
          </View>

          {contatos.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons
                name="people-outline"
                size={35}
                color="#9BBBAA"
              />

              <Text style={styles.emptyTitulo}>
                Nenhum contato cadastrado nesta sessão
              </Text>

              <Text style={styles.emptyTexto}>
                Adicione alguém de confiança para facilitar o acesso ao número.
              </Text>
            </View>
          ) : (
            contatos.map((item) => (
              <View
                key={item.id}
                style={styles.contatoCard}
              >
                <View style={styles.contatoIcon}>
                  <Ionicons
                    name="person-outline"
                    size={23}
                    color="#547F70"
                  />
                </View>

                <View style={styles.contatoInfo}>
                  <Text style={styles.contatoNome}>
                    {item.nome}
                  </Text>

                  <Text style={styles.contatoNumero}>
                    {item.numero}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.botaoLigar}
                  onPress={() => ligarContato(item.numero)}
                >
                  <Ionicons
                    name="call"
                    size={19}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>
            ))
          )}

          {/* RODAPÉ */}
          <View style={styles.footer}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#547F70"
            />

            <Text style={styles.footerTexto}>
              Cuidar de você também é pedir ajuda quando necessário.
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F5',
    paddingTop: Platform.OS === 'android'
      ? StatusBar.currentHeight
      : 0,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 25,
  },

  botaoVoltar: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#E4F0EB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#29483D',
  },

  headerEspaco: {
    width: 43,
  },

  intro: {
    marginBottom: 25,
  },

  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: '#E1EEE8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  titulo: {
    fontSize: 25,
    fontWeight: '800',
    color: '#29483D',
  },

  subtitulo: {
    fontSize: 13,
    color: '#82928A',
    lineHeight: 21,
    marginTop: 8,
  },

  cvvCard: {
    backgroundColor: '#547F70',
    borderRadius: 23,
    padding: 21,
    marginBottom: 22,
    elevation: 3,
    shadowColor: '#547F70',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
  },

  cvvHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  cvvIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cvvTitulo: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
  },

  cvvSubtitulo: {
    color: '#E0ECE6',
    fontSize: 11,
    marginTop: 3,
  },

  disponivel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 5,
  },

  pontoVerde: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#BCE8C9',
  },

  disponivelTexto: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  cvvDescricao: {
    color: '#E0ECE6',
    fontSize: 13,
    marginTop: 20,
    textAlign: 'center',
  },

  numeroCVV: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
    marginVertical: 10,
    letterSpacing: 2,
  },

  botaoCVV: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 8,
  },

  textoBotaoCVV: {
    color: '#547F70',
    fontSize: 14,
    fontWeight: '800',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 20,
    marginBottom: 22,
    elevation: 2,
    shadowColor: '#547F70',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 22,
  },

  cardIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: '#344B40',
  },

  cardSubtitulo: {
    fontSize: 11,
    color: '#94A199',
    marginTop: 4,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64766C',
    marginBottom: 8,
    marginTop: 5,
  },

  inputContainer: {
    height: 50,
    borderRadius: 13,
    backgroundColor: '#F3F7F5',
    borderWidth: 1,
    borderColor: '#E7EFEB',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    marginBottom: 15,
    gap: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#344B40',
    paddingVertical: 10,
  },

  botaoSalvar: {
    backgroundColor: '#547F70',
    borderRadius: 13,
    paddingVertical: 15,
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  listaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  listaTitulo: {
    fontSize: 17,
    fontWeight: '800',
    color: '#344B40',
  },

  listaSubtitulo: {
    fontSize: 11,
    color: '#94A199',
    marginTop: 4,
  },

  contador: {
    minWidth: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#DCEBE3',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },

  contadorTexto: {
    color: '#547F70',
    fontWeight: '800',
    fontSize: 14,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },

  emptyTitulo: {
    fontSize: 14,
    fontWeight: '800',
    color: '#52675B',
    textAlign: 'center',
    marginTop: 12,
  },

  emptyTexto: {
    fontSize: 12,
    color: '#94A199',
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 7,
  },

  contatoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 18,
    marginBottom: 11,
    elevation: 2,
    shadowColor: '#547F70',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  contatoIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  contatoInfo: {
    flex: 1,
  },

  contatoNome: {
    fontSize: 14,
    fontWeight: '800',
    color: '#344B40',
  },

  contatoNumero: {
    fontSize: 12,
    color: '#89978F',
    marginTop: 5,
  },

  botaoLigar: {
    width: 41,
    height: 41,
    borderRadius: 13,
    backgroundColor: '#547F70',
    alignItems: 'center',
    justifyContent: 'center',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 20,
    paddingHorizontal: 10,
  },

  footerTexto: {
    fontSize: 11,
    color: '#89978F',
    textAlign: 'center',
  },
});
