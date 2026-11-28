
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';
const IP_SERVIDOR = 'localhost';

export default function TelaBemEstar({ navigation, route }) {
  const idUsuario = route?.params?.id_usuario || 1;

  const [registos, setRegistos] = useState([]);
  const [mediaAnsiedade, setMediaAnsiedade] = useState(0);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarRegistros();
  }, []);

  async function buscarRegistros() {
    try {
      setCarregando(true);

      const response = await fetch(
        `http://${IP_SERVIDOR}/axon_api/buscarRegistro.php?id_usuario=${idUsuario}`
      );

      const json = await response.json();

      if (json.sucesso) {
        const registrosRecebidos = json.registros || [];

        setRegistos(registrosRecebidos);

        if (registrosRecebidos.length > 0) {
          const soma = registrosRecebidos.reduce(
            (total, item) => total + Number(item.ansiedade || 0),
            0
          );

          setMediaAnsiedade(
            (soma / registrosRecebidos.length).toFixed(1)
          );
        } else {
          setMediaAnsiedade(0);
        }
      }
    } catch (erro) {
      console.log('Erro ao buscar registros:', erro);
    } finally {
      setCarregando(false);
    }
  }

  function emojiHumor(humor) {
    switch (humor) {
      case 'Feliz':
        return '😄';
      case 'Neutro':
      case 'Calmo':
        return '😐';
      case 'Triste':
        return '😔';
      case 'Ansioso':
        return '😟';
      case 'Irritado':
        return '😠';
      default:
        return '🙂';
    }
  }

  function corHumor(humor) {
    switch (humor) {
      case 'Feliz':
        return '#E7F4EA';
      case 'Neutro':
      case 'Calmo':
        return '#EDF2EF';
      case 'Triste':
        return '#EAF0F8';
      case 'Ansioso':
      case 'Irritado':
        return '#FBEDEC';
      default:
        return '#EDF2EF';
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F3F7F5"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={VERDE_ESCURO}
            />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Meu bem-estar</Text>
            <Text style={styles.headerSubtitle}>Acompanhe sua evolução</Text>
          </View>

          <TouchableOpacity
            style={styles.headerButton}
            onPress={buscarRegistros}
            activeOpacity={0.7}
          >
            <Ionicons
              name="refresh-outline"
              size={22}
              color={VERDE_ESCURO}
            />
          </TouchableOpacity>
        </View>

        {/* INTRODUÇÃO */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons
              name="leaf-outline"
              size={27}
              color={VERDE_ESCURO}
            />
          </View>

          <View style={styles.introText}>
            <Text style={styles.introTitle}>
              Seu histórico
            </Text>

            <Text style={styles.introDescription}>
              Cada registro é uma oportunidade de entender melhor como você está.
            </Text>
          </View>
        </View>

        {/* RESUMO */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryTitle}>
                Resumo geral
              </Text>

              <Text style={styles.summarySubtitle}>
                Visão dos seus registros
              </Text>
            </View>

            <View style={styles.summaryIcon}>
              <Ionicons
                name="stats-chart-outline"
                size={22}
                color={VERDE_ESCURO}
              />
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <View style={styles.statIconGreen}>
                <Ionicons
                  name="document-text-outline"
                  size={19}
                  color={VERDE_ESCURO}
                />
              </View>

              <Text style={styles.statNumber}>
                {registos.length}
              </Text>

              <Text style={styles.statLabel}>
                Registros
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <View style={styles.statIconYellow}>
                <Ionicons
                  name="analytics-outline"
                  size={19}
                  color="#B58A36"
                />
              </View>

              <Text style={styles.statNumber}>
                {mediaAnsiedade}
              </Text>

              <Text style={styles.statLabel}>
                Média de ansiedade
              </Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <View style={styles.statIconPurple}>
                <Ionicons
                  name="pulse-outline"
                  size={19}
                  color="#8177B8"
                />
              </View>

              <Text style={styles.statNumber}>
                {registos.length > 0
                  ? `${registos[0].ansiedade}`
                  : '0'}
              </Text>

              <Text style={styles.statLabel}>
                Último registro
              </Text>
            </View>
          </View>

          <View style={styles.scaleContainer}>
            <Text style={styles.scaleText}>
              Média de ansiedade em uma escala de 0 a 10
            </Text>

            <Text style={styles.scaleValue}>
              {mediaAnsiedade}/10
            </Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(
                    100,
                    Math.max(0, Number(mediaAnsiedade) * 10)
                  )}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* HISTÓRICO */}
        <View style={styles.historyHeader}>
          <View>
            <Text style={styles.historyTitle}>
              Histórico de registros
            </Text>

            <Text style={styles.historySubtitle}>
              Consulte seus registros anteriores
            </Text>
          </View>

          <View style={styles.historyCount}>
            <Text style={styles.historyCountText}>
              {registos.length}
            </Text>
          </View>
        </View>

        {/* LISTA */}
        {carregando ? (
          <View style={styles.loadingCard}>
            <ActivityIndicator
              size="large"
              color={VERDE_ESCURO}
            />

            <Text style={styles.loadingText}>
              Carregando seus registros...
            </Text>
          </View>
        ) : registos.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="document-text-outline"
                size={35}
                color={VERDE_ESCURO}
              />
            </View>

            <Text style={styles.emptyTitle}>
              Nenhum registro ainda
            </Text>

            <Text style={styles.emptyDescription}>
              Quando você adicionar registros de bem-estar, eles aparecerão aqui.
            </Text>
          </View>
        ) : (
          <View style={styles.historyList}>
            {registos.map((item, index) => (
              <TouchableOpacity
                key={item.id_registro || index}
                style={styles.recordCard}
                onPress={() =>
                  navigation.navigate('TelaDetalheRegistro', {
                    registro: item,
                  })
                }
                activeOpacity={0.75}
              >
                <View
                  style={[
                    styles.emojiContainer,
                    { backgroundColor: corHumor(item.emocoes) },
                  ]}
                >
                  <Text style={styles.emoji}>
                    {emojiHumor(item.emocoes)}
                  </Text>
                </View>

                <View style={styles.recordInfo}>
                  <Text style={styles.recordMood}>
                    {item.emocoes || 'Humor não informado'}
                  </Text>

                  <Text style={styles.recordDate}>
                    {item.data_formatada || item.data_registro}
                  </Text>

                  {item.observacoes ? (
                    <Text
                      style={styles.recordObservation}
                      numberOfLines={1}
                    >
                      {item.observacoes}
                    </Text>
                  ) : null}
                </View>

                <View style={styles.recordRight}>
                  <View style={styles.scoreBadge}>
                    <Text style={styles.scoreValue}>
                      {item.ansiedade}/10
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={19}
                    color="#A5B0AA"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <Ionicons
            name="heart-outline"
            size={18}
            color={VERDE_ESCURO}
          />

          <Text style={styles.footerText}>
            Cuidar de si também é acompanhar como você se sente.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F5',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  scrollContent: {
    paddingHorizontal: 19,
    paddingTop: 12,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  headerButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#E5F0EC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerCenter: {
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

  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 23,
    gap: 13,
  },

  introIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: '#DCECE4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  introText: {
    flex: 1,
  },

  introTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#303C37',
    marginBottom: 5,
  },

  introDescription: {
    fontSize: 12,
    color: '#87918C',
    lineHeight: 18,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 19,
    marginBottom: 27,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 9,
      },
      android: {
        elevation: 3,
      },
    }),
  },

  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  summaryTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#303C37',
  },

  summarySubtitle: {
    fontSize: 11,
    color: '#929D98',
    marginTop: 4,
  },

  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statIconGreen: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  statIconYellow: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FBF3E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  statIconPurple: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F0EDFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  statNumber: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#303C37',
  },

  statLabel: {
    fontSize: 10,
    color: '#87918C',
    textAlign: 'center',
    marginTop: 4,
  },

  statDivider: {
    width: 1,
    height: 66,
    backgroundColor: '#EDF1EF',
  },

  scaleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },

  scaleText: {
    fontSize: 10,
    color: '#87918C',
    flex: 1,
  },

  scaleValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
    marginLeft: 8,
  },

  progressBackground: {
    height: 7,
    backgroundColor: '#EAF0ED',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: VERDE,
    borderRadius: 10,
  },

  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#303C37',
  },

  historySubtitle: {
    fontSize: 11,
    color: '#929D98',
    marginTop: 4,
  },

  historyCount: {
    minWidth: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#E5F0EC',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  historyCountText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
  },

  historyList: {
    gap: 11,
  },

  recordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },

  emojiContainer: {
    width: 49,
    height: 49,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  emoji: {
    fontSize: 25,
  },

  recordInfo: {
    flex: 1,
    minWidth: 0,
  },

  recordMood: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3D4943',
  },

  recordDate: {
    fontSize: 10,
    color: '#929D98',
    marginTop: 4,
  },

  recordObservation: {
    fontSize: 11,
    color: '#7F8A84',
    marginTop: 5,
  },

  recordRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 7,
    gap: 5,
  },

  scoreBadge: {
    backgroundColor: '#EAF3EF',
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  scoreValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: VERDE_ESCURO,
  },

  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 13,
    color: '#87918C',
    marginTop: 13,
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
  },

  emptyIcon: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#303C37',
    marginBottom: 7,
  },

  emptyDescription: {
    fontSize: 12,
    color: '#929D98',
    textAlign: 'center',
    lineHeight: 19,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    gap: 8,
  },

  footerText: {
    fontSize: 10,
    color: '#87918C',
    textAlign: 'center',
    flexShrink: 1,
  },
});
