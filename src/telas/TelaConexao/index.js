
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';

export default function TelaConexao({ navigation }) {
  const [nome, setNome] = useState('');
  const [codigo, setCodigo] = useState('');

  const conectarDispositivo = async () => {
    try {
      if (!nome.trim() || !codigo.trim()) {
        Alert.alert('Atenção', 'Preencha todos os campos.');
        return;
      }

      const form = new FormData();
      form.append('nome', nome.trim());
      form.append('codigo', codigo.trim());

      const res = await fetch(
        'http://localhost/axon_api/cadastrar_dispositivo.php',
        {
          method: 'POST',
          body: form,
        }
      );

      const text = await res.text();
      const data = JSON.parse(text);

      if (data.status === 'ok') {
        const dispositivoSalvo = {
          nome: nome.trim(),
          codigo: codigo.trim(),
          conectado: true,
        };

        await AsyncStorage.setItem(
          'dispositivo',
          JSON.stringify(dispositivoSalvo)
        );

        Alert.alert('Sucesso', 'Dispositivo conectado!');

        navigation.navigate('TelaDispositivo');
      } else {
        Alert.alert('Erro', data.msg || 'Não foi possível conectar o dispositivo.');
      }
    } catch (err) {
      console.log(err);
      Alert.alert('Erro', 'Falha de conexão com o servidor.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={23} color={VERDE_ESCURO} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Conectar dispositivo
          </Text>

          <View style={styles.headerIcon}>
            <Ionicons name="bluetooth-outline" size={23} color={VERDE_ESCURO} />
          </View>
        </View>

        {/* INTRODUÇÃO */}
        <View style={styles.intro}>
          <View style={styles.iconCircle}>
            <MaterialCommunityIcons
              name="watch-variant"
              size={85}
              color={VERDE_ESCURO}
            />
          </View>

          <Text style={styles.title}>
            Seu relógio, conectado!
          </Text>

          <Text style={styles.subtitle}>
            Cadastre seu dispositivo para acompanhar as informações disponíveis no aplicativo AXON.
          </Text>
        </View>

        {/* CARD DE CADASTRO */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIcon}>
              <Ionicons
                name="watch-outline"
                size={22}
                color={VERDE_ESCURO}
              />
            </View>

            <View style={styles.cardHeaderText}>
              <Text style={styles.cardTitle}>
                Dados do dispositivo
              </Text>

              <Text style={styles.cardDescription}>
                Informe os dados do seu relógio
              </Text>
            </View>
          </View>

          {/* NOME */}
          <Text style={styles.label}>
            Nome do dispositivo
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="pencil-outline"
              size={20}
              color="#8A9891"
            />

            <TextInput
              style={styles.input}
              placeholder="Ex: Meu relógio"
              placeholderTextColor="#A0AAA5"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          {/* CÓDIGO */}
          <Text style={styles.label}>
            Código do dispositivo
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="barcode-outline"
              size={20}
              color="#8A9891"
            />

            <TextInput
              style={styles.input}
              placeholder="Ex: MWP-2030"
              placeholderTextColor="#A0AAA5"
              value={codigo}
              onChangeText={setCodigo}
              autoCapitalize="characters"
            />
          </View>

          {/* BOTÃO */}
          <TouchableOpacity
            style={styles.button}
            onPress={conectarDispositivo}
            activeOpacity={0.8}
          >
            <Ionicons
              name="bluetooth"
              size={21}
              color="#FFFFFF"
            />

            <Text style={styles.buttonText}>
              Conectar dispositivo
            </Text>
          </TouchableOpacity>
        </View>

        {/* INFORMAÇÃO */}
        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={24}
            color={VERDE_ESCURO}
          />

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Antes de continuar
            </Text>

            <Text style={styles.infoDescription}>
              Confira se o nome e o código informados correspondem ao seu dispositivo.
            </Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 35,
    flexGrow: 1,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#E5F0EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#303C37',
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#E5F0EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  intro: {
    alignItems: 'center',
    marginBottom: 27,
  },

  iconCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: '#EAF3EF',
    borderWidth: 5,
    borderColor: '#D7E9E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#303C37',
    textAlign: 'center',
    marginBottom: 9,
  },

  subtitle: {
    fontSize: 14,
    color: '#78847F',
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 5,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 21,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 17,
  },

  cardIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  cardHeaderText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#303C37',
  },

  cardDescription: {
    fontSize: 12,
    color: '#87918C',
    marginTop: 3,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#46534C',
    marginTop: 17,
    marginBottom: 9,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F8F6',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DFEAE4',
    height: 53,
    paddingHorizontal: 14,
  },

  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 11,
    fontSize: 14,
    color: '#303C37',
  },

  button: {
    backgroundColor: VERDE,
    height: 55,
    borderRadius: 15,
    marginTop: 29,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EAF3EF',
    borderRadius: 17,
    padding: 17,
    marginTop: 20,
    gap: 12,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    marginBottom: 5,
  },

  infoDescription: {
    fontSize: 12,
    color: '#66756E',
    lineHeight: 18,
  },
});
