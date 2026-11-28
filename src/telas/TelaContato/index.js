
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

export default function TelaContato({ navigation }) {
  const [contatos, setContatos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);

  const API_URL = 'http://localhost/axon_api/buscar_contato.php';

  const buscarContatos = async () => {
    try {
      const form = new FormData();

      const response = await fetch(API_URL, {
        method: 'POST',
        body: form,
      });

      const json = await response.json();

      if (json.sucesso && Array.isArray(json.contatos)) {
        setContatos(json.contatos);
      } else if (Array.isArray(json)) {
        setContatos(json);
      } else {
        setContatos([]);
      }
    } catch (error) {
      console.error('Erro ao buscar contatos:', error);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setCarregando(true);
      buscarContatos();
    }, [])
  );

  const aoAtualizar = () => {
    setAtualizando(true);
    buscarContatos();
  };

  const renderContato = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Ionicons
          name="person-outline"
          size={25}
          color="#547F70"
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.nomeText}>
          {item.nome_contato || 'Contato sem nome'}
        </Text>

        <View style={styles.numeroContainer}>
          <Ionicons
            name="call-outline"
            size={14}
            color="#8A9A91"
          />
          <Text style={styles.numeroText}>
            {item.numero || 'Número não informado'}
          </Text>
        </View>
      </View>

      <View style={styles.statusIcon}>
        <Ionicons
          name="checkmark-circle"
          size={21}
          color="#7EAA95"
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#547F70" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Contatos</Text>

        <View style={styles.headerSpace} />
      </View>

      {/* INTRODUÇÃO */}
      <View style={styles.intro}>
        <View style={styles.introIcon}>
          <Ionicons name="people-outline" size={28} color="#547F70" />
        </View>

        <Text style={styles.title}>Rede de contatos</Text>

        <Text style={styles.subtitle}>
          Confira os contatos cadastrados para sua rede de apoio.
        </Text>
      </View>

      {/* CONTADOR */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Seus contatos</Text>
          <Text style={styles.sectionSubtitle}>
            Pessoas cadastradas no sistema
          </Text>
        </View>

        {!carregando && (
          <View style={styles.counter}>
            <Text style={styles.counterText}>
              {contatos.length}
            </Text>
          </View>
        )}
      </View>

      {/* LISTA */}
      {carregando ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#547F70" />
          <Text style={styles.loadingText}>
            Carregando contatos...
          </Text>
        </View>
      ) : (
        <FlatList
          data={contatos}
          keyExtractor={(item, index) =>
            item.id_contato?.toString() || index.toString()
          }
          renderItem={renderContato}
          contentContainerStyle={[
            styles.listContainer,
            contatos.length === 0 && styles.emptyList,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={aoAtualizar}
              colors={['#547F70']}
              tintColor="#547F70"
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="people-outline"
                  size={38}
                  color="#8BAF9E"
                />
              </View>

              <Text style={styles.emptyTitle}>
                Nenhum contato encontrado
              </Text>

              <Text style={styles.emptyText}>
                Os contatos cadastrados aparecerão aqui.
              </Text>

              <TouchableOpacity
                style={styles.refreshButton}
                onPress={aoAtualizar}
              >
                <Ionicons name="refresh-outline" size={17} color="#547F70" />
                <Text style={styles.refreshButtonText}>Atualizar lista</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}

      {/* RODAPÉ */}
      <View style={styles.footer}>
        <Ionicons
          name="shield-checkmark-outline"
          size={17}
          color="#547F70"
        />
        <Text style={styles.footerText}>
          Sua rede de apoio é importante.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7F5',
    paddingTop: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    marginBottom: 25,
  },

  backButton: {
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

  headerSpace: {
    width: 43,
  },

  intro: {
    paddingHorizontal: 24,
    marginBottom: 28,
  },

  introIcon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: '#E1EEE8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#29483D',
  },

  subtitle: {
    fontSize: 14,
    color: '#82928A',
    marginTop: 7,
    lineHeight: 21,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 23,
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#344B40',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#97A59D',
    marginTop: 4,
  },

  counter: {
    minWidth: 35,
    height: 35,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#DCEBE3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  counterText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#547F70',
  },

  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 19,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#547F70',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 7,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  infoBox: {
    flex: 1,
  },

  nomeText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#344B40',
  },

  numeroContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 7,
  },

  numeroText: {
    fontSize: 13,
    color: '#89978F',
  },

  statusIcon: {
    marginLeft: 8,
  },

  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 13,
    color: '#82928A',
  },

  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyBox: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 30,
  },

  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 25,
    backgroundColor: '#E4F0EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#344B40',
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 13,
    color: '#94A199',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#E4F0EB',
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 20,
  },

  refreshButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#547F70',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 16,
  },

  footerText: {
    fontSize: 11,
    color: '#89978F',
  },
});
