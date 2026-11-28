import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';
import { Calendar } from 'react-native-calendars';

const API_URL = 'http://localhost/axon_api';

export default function TelaConsulta({ navigation }) {

  const [especialidade, setEspecialidade] = useState('');
  const [medicos, setMedicos] = useState([]);
  const [medicoSelecionado, setMedicoSelecionado] = useState('');
  const [loadingMedicos, setLoadingMedicos] = useState(false);

  const [dataSelecionada, setDataSelecionada] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);

  const [horaSelecionada, setHoraSelecionada] = useState('');
  const [carregando, setCarregando] = useState(false);

  // ========================================
  // ESCOLHER ESPECIALIDADE
  // ========================================

  const handleEspecialidadeChange = (itemValue) => {

    setEspecialidade(itemValue);
    setMedicoSelecionado('');
    setMedicos([]);

    if (itemValue !== '') {
      carregarMedicos(itemValue);
    }
  };

  // ========================================
  // BUSCAR MÉDICOS
  // ========================================

  const carregarMedicos = async (especialidadeEscolhida) => {

    setLoadingMedicos(true);

    try {

      const url =
        `${API_URL}/especialidade.php?especialidade=` +
        encodeURIComponent(especialidadeEscolhida);

      console.log('Buscando médicos em:', url);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Erro HTTP: ' + response.status);
      }

      const data = await response.json();

      console.log('Médicos recebidos:', data);

      if (Array.isArray(data)) {

        setMedicos(data);

        if (data.length === 0) {
          Alert.alert(
            'Aviso',
            'Nenhum médico encontrado para esta especialidade.'
          );
        }

      } else {

        setMedicos([]);

        Alert.alert(
          'Aviso',
          'Nenhum médico encontrado.'
        );
      }

    } catch (error) {

      console.error('Erro ao carregar médicos:', error);

      setMedicos([]);

      Alert.alert(
        'Erro',
        'Não foi possível carregar a lista de médicos.'
      );

    } finally {

      setLoadingMedicos(false);
    }
  };

  // ========================================
  // AGENDAR CONSULTA
  // ========================================

  const marcarConsulta = async () => {

    if (
      !especialidade ||
      !medicoSelecionado ||
      !dataSelecionada ||
      !horaSelecionada
    ) {

      Alert.alert(
        'Atenção',
        'Preencha todos os campos antes de continuar.'
      );

      return;
    }

    setCarregando(true);

    try {

      // PEGA O USUÁRIO LOGADO

      const usuarioSalvo =
        await AsyncStorage.getItem('usuario');

      if (!usuarioSalvo) {

        Alert.alert(
          'Erro',
          'Usuário não encontrado. Faça login novamente.'
        );

        setCarregando(false);
        return;
      }

      const usuario = JSON.parse(usuarioSalvo);

      console.log('Usuário logado:', usuario);

      // PEGA O ID DO USUÁRIO

      const id_usuario = usuario.id_usuario;

      if (!id_usuario) {

        Alert.alert(
          'Erro',
          'ID do usuário não encontrado. Faça login novamente.'
        );

        setCarregando(false);
        return;
      }

      // ENVIA PARA O PHP

      const response = await fetch(
        `${API_URL}/consulta.php`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({

            id_usuario: id_usuario,
            id_medico: medicoSelecionado,
            data_consulta: dataSelecionada,
            horario: horaSelecionada,

          }),
        }
      );

      if (!response.ok) {
        throw new Error('Erro HTTP: ' + response.status);
      }

      const resData = await response.json();

      console.log('Resposta do agendamento:', resData);

      // SUCESSO

      if (resData.status === 'success') {

        Alert.alert(
          'Sucesso!',
          resData.message || 'Consulta agendada com sucesso!'
        );

        navigation.navigate('Tela1');

      } else {

        Alert.alert(
          'Erro',
          resData.message || 'Erro ao agendar consulta.'
        );
      }

    } catch (error) {

      console.error('Erro ao agendar consulta:', error);

      Alert.alert(
        'Erro de Conexão',
        'Falha ao se comunicar com o servidor.'
      );

    } finally {

      setCarregando(false);
    }
  };

  // ========================================
  // TELA
  // ========================================

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      showsVerticalScrollIndicator={false}
    >

      {/* BOTÃO VOLTAR */}

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >

        <Text style={styles.textoVoltar}>
          ← Voltar
        </Text>

      </TouchableOpacity>

      {/* CABEÇALHO */}

      <View style={styles.cabecalho}>

        <Text style={styles.iconeCabecalho}>
          ✦
        </Text>

        <Text style={styles.titulo}>
          Agendar Consulta
        </Text>

        <Text style={styles.subtitulo}>
          Encontre um profissional e escolha o melhor horário para você.
        </Text>

      </View>

      <View style={styles.formulario}>

        <Text style={styles.etapa}>
          01  ·  PROFISSIONAL
        </Text>

        <Text style={styles.rotulo}>
          Especialidade
        </Text>

        {/* ESPECIALIDADE */}

        <View style={styles.pickerBox}>

          <Picker
            selectedValue={especialidade}
            onValueChange={handleEspecialidadeChange}
            style={styles.picker}
            dropdownIconColor="#9BC6B8"
          >

            <Picker.Item
              label="Escolha especialidade"
              value=""
            />

            <Picker.Item
              label="Psicologia"
              value="Psicologia"
            />

            <Picker.Item
              label="Psiquiatria"
              value="Psiquiatria"
            />

            <Picker.Item
              label="Terapeuta"
              value="Terapeuta"
            />

          </Picker>

        </View>

        {/* MÉDICO */}

        {especialidade !== '' && (
          <>

            <Text style={styles.rotulo}>
              Profissional
            </Text>

            <View style={styles.pickerBox}>

              {loadingMedicos ? (

                <ActivityIndicator
                  style={{ paddingVertical: 15 }}
                  color="#9BC6B8"
                />

              ) : (

                <Picker
                  selectedValue={medicoSelecionado}
                  onValueChange={setMedicoSelecionado}
                  style={styles.picker}
                  dropdownIconColor="#9BC6B8"
                >

                  <Picker.Item
                    label="Escolha o médico"
                    value=""
                  />

                  {medicos.map((medico) => (

                    <Picker.Item
                      key={String(medico.id_medico)}
                      label={medico.nome}
                      value={String(medico.id_medico)}
                    />

                  ))}

                </Picker>

              )}

            </View>

          </>
        )}

        <Text style={styles.etapa}>
          02  ·  DATA E HORÁRIO
        </Text>

        <Text style={styles.rotulo}>
          Data da consulta
        </Text>

        {/* DATA */}

        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowCalendar(true)}
        >

          <Text style={styles.texto}>
            📅 {dataSelecionada || 'Selecionar data'}
          </Text>

        </TouchableOpacity>

        {/* CALENDÁRIO */}

        <Modal
          visible={showCalendar}
          transparent
          animationType="fade"
          onRequestClose={() => setShowCalendar(false)}
        >

          <View style={styles.modalBg}>

            <View style={styles.calendarCard}>

              <Calendar

                onDayPress={(day) => {

                  setDataSelecionada(day.dateString);

                  setShowCalendar(false);

                }}

                markedDates={
                  dataSelecionada
                    ? {
                        [dataSelecionada]: {
                          selected: true,
                          selectedColor: '#9BC6B8',
                        },
                      }
                    : {}
                }

                theme={{

                  todayTextColor: '#9BC6B8',

                  selectedDayBackgroundColor: '#9BC6B8',

                  arrowColor: '#9BC6B8',

                }}

              />

            </View>

            <TouchableOpacity
              style={styles.botaoFechar}
              onPress={() => setShowCalendar(false)}
            >

              <Text style={styles.textoFechar}>
                Fechar
              </Text>

            </TouchableOpacity>

          </View>

        </Modal>

        {/* HORÁRIO */}

        <Text style={styles.rotulo}>
          Horário disponível
        </Text>

        <View style={styles.pickerBox}>

          <Picker
            selectedValue={horaSelecionada}
            onValueChange={setHoraSelecionada}
            style={styles.picker}
            dropdownIconColor="#9BC6B8"
          >

            <Picker.Item label="Escolha horário" value="" />

            <Picker.Item label="08:00" value="08:00" />
            <Picker.Item label="09:00" value="09:00" />
            <Picker.Item label="10:00" value="10:00" />
            <Picker.Item label="11:00" value="11:00" />
            <Picker.Item label="14:00" value="14:00" />
            <Picker.Item label="15:00" value="15:00" />
            <Picker.Item label="16:00" value="16:00" />
            <Picker.Item label="17:00" value="17:00" />

          </Picker>

        </View>

        {/* CONFIRMAR */}

        <TouchableOpacity
          style={[
            styles.botao,
            carregando && styles.botaoDesabilitado,
          ]}
          onPress={marcarConsulta}
          disabled={carregando}
        >

          {carregando ? (

            <ActivityIndicator color="#FFFFFF" />

          ) : (

            <Text style={styles.textoBotao}>
              Confirmar Consulta
            </Text>

          )}

        </TouchableOpacity>

      </View>

      <Text style={styles.rodape}>
        AXON · Cuidar de você também é prioridade.
      </Text>

    </ScrollView>
  );
}

// ========================================
// ESTILOS
// ========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F2F8F5',
  },

  conteudo: {
    flexGrow: 1,
    paddingTop: 52,
    paddingBottom: 35,
    paddingHorizontal: 22,
  },

  cabecalho: {
    backgroundColor: '#9BC6B8',
    borderRadius: 24,
    padding: 24,
    marginBottom: 22,
    shadowColor: '#9BC6B8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 5,
  },

  iconeCabecalho: {
    color: '#FFFFFF',
    fontSize: 25,
    marginBottom: 8,
  },

  botaoVoltar: {
    alignSelf: 'flex-start',
    marginBottom: 17,
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: 12,
    backgroundColor: '#9BC6B8',
  },

  textoVoltar: {
    fontSize: 14,
    color: '#29483E',
    fontWeight: '700',
  },

  titulo: {
    fontSize: 27,
    textAlign: 'left',
    marginBottom: 8,
    fontWeight: '800',
    color: '#29483E',
  },

  subtitulo: {
    fontSize: 14,
    lineHeight: 21,
    color: '#29483E',
  },

  formulario: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 19,
    borderWidth: 1,
    borderColor: '#D9EAE3',
    shadowColor: '#9BC6B8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },

  etapa: {
    color: '#9BC6B8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 7,
    marginBottom: 13,
  },

  rotulo: {
    color: '#405B52',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 13,
    marginBottom: 7,
  },

  input: {
    borderWidth: 1,
    borderColor: '#C8DED5',
    borderRadius: 13,
    paddingVertical: 15,
    paddingHorizontal: 14,
    marginTop: 3,
    width: '100%',
    backgroundColor: '#F8FBF9',
    alignSelf: 'center',
  },

  texto: {
    fontSize: 15,
    color: '#52796B',
    fontWeight: '600',
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: '#C8DED5',
    borderRadius: 13,
    marginTop: 3,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: '#F8FBF9',
    overflow: 'hidden',
  },

  picker: {
    height: 53,
    color: '#405B52',
    backgroundColor: '#F8FBF9',
  },

  modalBg: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(34, 59, 50, 0.50)',
  },

  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    padding: 7,
  },

  botaoFechar: {
    marginTop: 15,
    backgroundColor: '#9BC6B8',
    padding: 14,
    borderRadius: 13,
    alignItems: 'center',
  },

  textoFechar: {
    color: '#29483E',
    fontWeight: '700',
  },

  botao: {
    marginTop: 22,
    backgroundColor: '#9BC6B8',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    minHeight: 54,
    alignSelf: 'center',
    shadowColor: '#9BC6B8', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 7,
    elevation: 3,
  },

  botaoDesabilitado: {
    opacity: 0.7,
  },

  textoBotao: {
    color: '#29483E',
    fontWeight: '800',
    fontSize: 16,
  },

  rodape: {
    textAlign: 'center',
    color: '#789187',
    fontSize: 12,
    marginTop: 18,
  },

});