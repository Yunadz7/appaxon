
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';
const IP_SERVIDOR = 'localhost';

export default function TelaSensor({ navigation }) {
  const [bpm, setBpm] = useState('--');
  const [spo2, setSpo2] = useState('--');
  const [ansiedade, setAnsiedade] = useState('Conectando...');
  const [carregando, setCarregando] = useState(true);

  const buscarDadosSensor = async () => {
    try {
      const response = await fetch(
        `http://${IP_SERVIDOR}/axon_api/buscar_leituras.php`
      );

      const data = await response.json();

      if (data.status === 'sucesso') {
        setBpm(data.bpm);
        setSpo2(data.spo2);
        setAnsiedade(data.ansiedade);
      } else {
        setAnsiedade('Aguardando sensor...');
      }
    } catch (error) {
      console.log('Erro ao buscar dados do sensor:', error);
      setAnsiedade('Erro na conexão');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarDadosSensor();

    const intervalo = setInterval(() => {
      buscarDadosSensor();
    }, 1500);

    return () => clearInterval(intervalo);
  }, []);

  const getCorAnsiedade = () => {
    if (ansiedade === 'Calmo') return '#4DAB78';
    if (ansiedade === 'Ansiedade Média') return '#D6A943';
    if (ansiedade === 'Ansiedade Alta') return '#D76B6B';
    return '#87948D';
  };

  const getIconeAnsiedade = () => {
    if (ansiedade === 'Calmo') return 'leaf-outline';
    if (ansiedade === 'Ansiedade Média') return 'alert-circle-outline';
    if (ansiedade === 'Ansiedade Alta') return 'warning-outline';
    return 'time-outline';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('TelaDispositivo')}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={22} color={VERDE_ESCURO} />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Monitoramento</Text>
            <Text style={styles.headerSubtitle}>Dados do seu dispositivo</Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="pulse-outline" size={23} color={VERDE_ESCURO} />
          </View>
        </View>

        {/* BOAS-VINDAS */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>Suas leituras</Text>
          <Text style={styles.introDescription}>
            Acompanhe as informações recebidas pelo seu dispositivo em tempo real.
          </Text>
        </View>

        {/* STATUS */}
        <View style={styles.connectionCard}>
          <View style={styles.connectionLeft}>
            <View style={styles.connectionIcon}>
              <Ionicons name="bluetooth-outline" size={19} color={VERDE_ESCURO} />
            </View>

            <View>
              <Text style={styles.connectionTitle}>
                Conexão do sensor
              </Text>
              <Text style={styles.connectionSubtitle}>
                {carregando ? 'Estabelecendo conexão...' : 'Atualização automática'}
              </Text>
            </View>
          </View>

          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Ativo</Text>
          </View>
        </View>

        {carregando ? (
          <View style={styles.loadingCard}>
            <View style={styles.loadingIcon}>
              <ActivityIndicator size="large" color={VERDE_ESCURO} />
            </View>
            <Text style={styles.loadingTitle}>Carregando leituras</Text>
            <Text style={styles.loadingDescription}>
              Aguarde enquanto buscamos os dados do sensor.
            </Text>
          </View>
        ) : (
          <>
            {/* ESTADO ATUAL */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Estado atual</Text>
              <Text style={styles.sectionCaption}>Classificação do sistema</Text>
            </View>

            <View
              style={[
                styles.anxietyCard,
                { backgroundColor: getCorAnsiedade() },
              ]}
            >
              <View style={styles.anxietyTop}>
                <View style={styles.anxietyIcon}>
                  <Ionicons
                    name={getIconeAnsiedade()}
                    size={29}
                    color="#FFFFFF"
                  />
                </View>

                <View style={styles.anxietyLabelContainer}>
                  <Text style={styles.anxietyLabel}>RESULTADO ATUAL</Text>
                  <Text style={styles.anxietyStatus}>Leitura recebida</Text>
                </View>

                <Ionicons
                  name="pulse-outline"
                  size={27}
                  color="rgba(255,255,255,0.8)"
                />
              </View>

              <Text style={styles.anxietyValue}>
                {ansiedade}
              </Text>

              <View style={styles.anxietyFooter}>
                <Ionicons
                  name="information-circle-outline"
                  size={15}
                  color="#FFFFFF"
                />
                <Text style={styles.anxietyFooterText}>
                  Classificação estimada pelo sistema
                </Text>
              </View>
            </View>

            {/* MÉTRICAS */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Indicadores do sensor</Text>
              <Text style={styles.sectionCaption}>Dados recebidos</Text>
            </View>

            <View style={styles.metricsGrid}>
              {/* BPM */}
              <View style={styles.metricCard}>
                <View style={styles.metricTop}>
                  <View style={styles.heartIcon}>
                    <Ionicons name="heart" size={23} color="#D76B78" />
                  </View>
                  <Ionicons name="ellipsis-horizontal" size={21} color="#B4BDB8" />
                </View>

                <Text style={styles.metricLabel}>
                  Frequência cardíaca
                </Text>

                <View style={styles.metricValueRow}>
                  <Text style={styles.metricValue}>{bpm}</Text>
                  <Text style={styles.metricUnit}>BPM</Text>
                </View>

                <View style={styles.metricBottom}>
                  <View style={styles.metricLine} />
                  <Text style={styles.metricDescription}>
                    Batimentos por minuto
                  </Text>
                </View>
              </View>

              {/* SPO2 */}
              <View style={styles.metricCard}>
                <View style={styles.metricTop}>
                  <View style={styles.waterIcon}>
                    <Ionicons name="water" size={23} color="#579AC5" />
                  </View>
                  <Ionicons name="ellipsis-horizontal" size={21} color="#B4BDB8" />
                </View>

                <Text style={styles.metricLabel}>
                  Saturação de oxigênio
                </Text>

                <View style={styles.metricValueRow}>
                  <Text style={styles.metricValue}>{spo2}</Text>
                  <Text style={styles.metricUnit}>%</Text>
                </View>

                <View style={styles.metricBottom}>
                  <View style={styles.metricLineBlue} />
                  <Text style={styles.metricDescription}>
                    SpO₂ registrada pelo sensor
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}

        {/* INFORMAÇÃO */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={VERDE_ESCURO}
            />
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Informação importante
            </Text>

            <Text style={styles.infoDescription}>
              As leituras são informações fornecidas pelo sensor e não substituem uma avaliação profissional. A classificação de ansiedade não representa um diagnóstico.
            </Text>
          </View>
        </View>

        {/* VOLTAR */}
        <TouchableOpacity
          style={styles.backBottomButton}
          onPress={() => navigation.navigate('TelaDispositivo')}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={18} color={VERDE_ESCURO} />
          <Text style={styles.backBottomText}>
            Voltar para meu dispositivo
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: '#E5F0EC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#303C37',
  },

  headerSubtitle: {
    fontSize: 11,
    color: '#87918C',
    marginTop: 3,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: '#E5F0EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  intro: {
    marginBottom: 22,
  },

  introTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#303C37',
    marginBottom: 7,
  },

  introDescription: {
    fontSize: 13,
    color: '#87918C',
    lineHeight: 20,
  },

  connectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  connectionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  connectionIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#EAF3EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },

  connectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3D4943',
  },

  connectionSubtitle: {
    fontSize: 10,
    color: '#929D98',
    marginTop: 4,
  },

  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5EC',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#4DAB78',
    marginRight: 5,
  },

  onlineText: {
    fontSize: 10,
    color: '#43845B',
    fontWeight: 'bold',
  },

  sectionHeader: {
    marginBottom: 12,
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#303C37',
  },

  sectionCaption: {
    fontSize: 11,
    color: '#929D98',
    marginTop: 4,
  },

  anxietyCard: {
    borderRadius: 22,
    padding: 21,
    marginBottom: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  anxietyTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  anxietyIcon: {
    width: 51,
    height: 51,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  anxietyLabelContainer: {
    flex: 1,
  },

  anxietyLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 1,
  },

  anxietyStatus: {
    fontSize: 11,
    color: '#FFFFFF',
    marginTop: 4,
  },

  anxietyValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
  },

  anxietyFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    gap: 6,
  },

  anxietyFooterText: {
    color: '#FFFFFF',
    fontSize: 11,
    opacity: 0.9,
  },

  metricsGrid: {
    gap: 13,
  },

  metricCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 19,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
  },

  metricTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  heartIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#FCEEEF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  waterIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#EAF3FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  metricLabel: {
    fontSize: 13,
    color: '#87918C',
    marginBottom: 5,
  },

  metricValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },

  metricValue: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#303C37',
  },

  metricUnit: {
    fontSize: 14,
    color: '#929D98',
    marginLeft: 7,
  },

  metricBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },

  metricLine: {
    width: 25,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#D9858E',
  },

  metricLineBlue: {
    width: 25,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#579AC5',
  },

  metricDescription: {
    fontSize: 10,
    color: '#A0AAA5',
  },

  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },

  loadingIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#303C37',
    marginTop: 15,
  },

  loadingDescription: {
    fontSize: 12,
    color: '#929D98',
    textAlign: 'center',
    marginTop: 6,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EAF3EF',
    borderRadius: 18,
    padding: 17,
    marginTop: 23,
    gap: 12,
  },

  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: '#D8EAE1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    marginBottom: 5,
  },

  infoDescription: {
    fontSize: 11,
    color: '#66756E',
    lineHeight: 17,
  },

  backBottomButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    padding: 14,
    gap: 8,
  },

  backBottomText: {
    color: VERDE_ESCURO,
    fontWeight: 'bold',
    fontSize: 13,
  },
});
