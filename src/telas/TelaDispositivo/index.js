
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';

export default function TelaDispositivo() {
  const navigation = useNavigation();
  const [dispositivo, setDispositivo] = React.useState(null);

  React.useEffect(() => {
    const carregar = async () => {
      try {
        const data = await AsyncStorage.getItem('dispositivo');

        if (data) {
          setDispositivo(JSON.parse(data));
        } else {
          setDispositivo(null);
        }
      } catch (err) {
        console.log(err);
        setDispositivo(null);
      }
    };

    const unsubscribe = navigation.addListener('focus', carregar);
    carregar();

    return unsubscribe;
  }, [navigation]);

  const desconectar = async () => {
    try {
      await AsyncStorage.removeItem('dispositivo');
      setDispositivo(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate('TelaUsuario')}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={23} color={VERDE_ESCURO} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>
              Meu dispositivo
            </Text>

            <View style={styles.headerIcon}>
              <Ionicons
                name="watch-outline"
                size={23}
                color={VERDE_ESCURO}
              />
            </View>
          </View>

          {/* INTRODUÇÃO */}
          <View style={styles.intro}>
            <Text style={styles.title}>
              Conecte seu relógio
            </Text>

            <Text style={styles.subtitle}>
              Acompanhe as informações do seu dispositivo e consulte suas leituras.
            </Text>
          </View>

          {/* CARD PRINCIPAL */}
          <View style={styles.mainCard}>

            {/* ÍCONE DO RELÓGIO */}
            <View style={styles.watchSection}>
              <View style={styles.watchCircle}>
                <MaterialCommunityIcons
                  name="watch-variant"
                  size={85}
                  color={VERDE_ESCURO}
                />
              </View>

              <View
                style={[
                  styles.statusBox,
                  dispositivo ? styles.connected : styles.disconnected,
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    dispositivo
                      ? styles.connectedDot
                      : styles.disconnectedDot,
                  ]}
                />

                <Text style={styles.statusText}>
                  {dispositivo
                    ? `Conectado: ${dispositivo.nome || 'Dispositivo'}`
                    : 'Desconectado'}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            {/* BENEFÍCIOS */}
            <View style={styles.benefitsSection}>
              <Text style={styles.benefitsTitle}>
                Benefícios da conexão
              </Text>

              <Text style={styles.benefitsDescription}>
                Com seu relógio conectado, você poderá acompanhar:
              </Text>

              <View style={styles.benefitItem}>
                <View style={styles.benefitIcon}>
                  <Ionicons name="happy-outline" size={21} color={VERDE_ESCURO} />
                </View>
                <Text style={styles.benefitText}>
                  Monitoramento de humor
                </Text>
              </View>

              <View style={styles.benefitItem}>
                <View style={styles.benefitIcon}>
                  <Ionicons name="pulse-outline" size={21} color={VERDE_ESCURO} />
                </View>
                <Text style={styles.benefitText}>
                  Acompanhamento de sinais do dispositivo
                </Text>
              </View>

              <View style={styles.benefitItem}>
                <View style={styles.benefitIcon}>
                  <Ionicons name="notifications-outline" size={21} color={VERDE_ESCURO} />
                </View>
                <Text style={styles.benefitText}>
                  Lembretes de autocuidado
                </Text>
              </View>
            </View>

            {/* VER LEITURAS */}
            {dispositivo && (
              <TouchableOpacity
                style={styles.sensorDataButton}
                onPress={() => navigation.navigate('TelaSensor')}
                activeOpacity={0.8}
              >
                <Ionicons name="analytics-outline" size={21} color={VERDE_ESCURO} />

                <Text style={styles.sensorDataButtonText}>
                  Ver leituras do dispositivo
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={VERDE_ESCURO}
                />
              </TouchableOpacity>
            )}

            {/* CONECTAR / TROCAR */}
            <TouchableOpacity
              style={styles.connectButton}
              onPress={() => navigation.navigate('TelaConexao')}
              activeOpacity={0.8}
            >
              <Ionicons
                name={dispositivo ? 'swap-horizontal' : 'bluetooth-outline'}
                size={21}
                color="#FFFFFF"
              />

              <Text style={styles.connectButtonText}>
                {dispositivo
                  ? 'Trocar de dispositivo'
                  : 'Conectar novo dispositivo'}
              </Text>
            </TouchableOpacity>

            {/* DESCONECTAR */}
            {dispositivo && (
              <TouchableOpacity
                style={styles.disconnectButton}
                onPress={desconectar}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="unlink-outline"
                  size={18}
                  color="#D45F5F"
                />

                <Text style={styles.disconnectText}>
                  Desconectar dispositivo
                </Text>
              </TouchableOpacity>
            )}

          </View>

          {/* INFORMAÇÃO */}
          <View style={styles.infoCard}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color={VERDE_ESCURO}
            />

            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>
                Sobre a conexão
              </Text>

              <Text style={styles.infoDescription}>
                Mantenha seu dispositivo conectado para consultar as informações disponíveis no aplicativo.
              </Text>
            </View>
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

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 35,
  },

  content: {
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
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
    fontSize: 19,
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
    marginBottom: 24,
  },

  title: {
    fontSize: 25,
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
    paddingHorizontal: 8,
  },

  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },

  watchSection: {
    alignItems: 'center',
    marginBottom: 22,
    paddingTop: 8,
  },

  watchCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#D7E9E1',
  },

  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 15,
  },

  connected: {
    backgroundColor: '#E5F4EA',
  },

  disconnected: {
    backgroundColor: '#FCECEC',
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 7,
  },

  connectedDot: {
    backgroundColor: '#399B60',
  },

  disconnectedDot: {
    backgroundColor: '#D85C5C',
  },

  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#48534E',
  },

  divider: {
    height: 1,
    backgroundColor: '#EDF1EF',
    marginBottom: 23,
  },

  benefitsSection: {
    marginBottom: 10,
  },

  benefitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#303C37',
    marginBottom: 7,
  },

  benefitsDescription: {
    fontSize: 13,
    color: '#87918C',
    marginBottom: 17,
    lineHeight: 19,
  },

  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  benefitIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  benefitText: {
    flex: 1,
    fontSize: 14,
    color: '#56615B',
  },

  sensorDataButton: {
    backgroundColor: '#EAF3EF',
    borderWidth: 1,
    borderColor: VERDE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 14,
    marginTop: 12,
  },

  sensorDataButtonText: {
    color: VERDE_ESCURO,
    fontWeight: 'bold',
    fontSize: 14,
    flex: 1,
    marginLeft: 10,
  },

  connectButton: {
    backgroundColor: VERDE,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
    gap: 9,
  },

  connectButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  disconnectButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 19,
    padding: 8,
    gap: 7,
  },

  disconnectText: {
    color: '#D45F5F',
    fontWeight: '600',
    fontSize: 13,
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

  infoTextContainer: {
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
