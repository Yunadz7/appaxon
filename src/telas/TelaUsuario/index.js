
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const VERDE = '#9BC6B8';
const VERDE_ESCURO = '#547F70';

const IP_SERVIDOR = 'localhost';

export default function TelaUsuario({ navigation }) {

  // LOGOUT
  const handleLogout = async () => {
    try {
      await fetch(`http://${IP_SERVIDOR}/axon/logout.php`);
    } catch (error) {
      console.log('Não foi possível comunicar com o servidor:', error);
    } finally {
      await AsyncStorage.removeItem('usuario');

      navigation.reset({
        index: 0,
        routes: [{ name: 'Principal' }],
      });
    }
  };

  // ABRIR MENU LATERAL
  const abrirMenu = () => {
    const drawerPai = navigation.getParent();

    if (drawerPai && typeof drawerPai.openDrawer === 'function') {
      drawerPai.openDrawer();
    } else if (typeof navigation.openDrawer === 'function') {
      navigation.openDrawer();
    } else {
      navigation.navigate('Tela1', { screen: 'TelaUsuario' });
    }
  };

  return (
    <View style={styles.container}>

      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.botaoMenu}
          onPress={abrirMenu}
          activeOpacity={0.75}
        >
          <Ionicons
            name="menu"
            size={27}
            color={VERDE_ESCURO}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitulo}>
          Minha Conta
        </Text>

        <View style={styles.espacoHeader} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollConteudo}
      >

        {/* PERFIL */}
        <View style={styles.perfilContainer}>
          <View style={styles.avatarBox}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/200' }}
              style={styles.avatar}
            />

            <View style={styles.statusAvatar}>
              <Ionicons
                name="checkmark"
                size={13}
                color="#FFFFFF"
              />
            </View>
          </View>

          <Text style={styles.nomePerfil}>
            Meu Perfil
          </Text>

          <Text style={styles.subtituloPerfil}>
            Gerencie suas informações e acompanhe seu bem-estar.
          </Text>
        </View>

        {/* BEM-ESTAR */}
        <Text style={styles.tituloSecao}>
          Meu acompanhamento
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.cardBemEstar}
          onPress={() => navigation.navigate('TelaBemEstar')}
        >
          <View style={styles.cardBemEstarTopo}>
            <View style={styles.iconeBemEstar}>
              <Ionicons
                name="heart-outline"
                size={24}
                color={VERDE_ESCURO}
              />
            </View>

            <View style={styles.textosBemEstar}>
              <Text style={styles.cardTitle}>
                Meu Bem-estar semanal
              </Text>

              <Text style={styles.cardDescricao}>
                Acompanhe seus registros emocionais.
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={21}
              color="#91A49A"
            />
          </View>

          <View style={styles.divisor} />

          <View style={styles.moods}>
            <View style={styles.moodItem}>
              <Text style={styles.moodEmoji}>😊</Text>
              <Text style={styles.moodLegenda}>Bem</Text>
            </View>

            <View style={styles.moodItem}>
              <Text style={styles.moodEmoji}>😐</Text>
              <Text style={styles.moodLegenda}>Neutro</Text>
            </View>

            <View style={styles.moodItem}>
              <Text style={styles.moodEmoji}>😢</Text>
              <Text style={styles.moodLegenda}>Triste</Text>
            </View>

            <View style={styles.moodItem}>
              <Text style={styles.moodEmoji}>😃</Text>
              <Text style={styles.moodLegenda}>Ótimo</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* OPÇÕES */}
        <Text style={styles.tituloSecao}>
          Configurações e suporte
        </Text>

        <View style={styles.menuCard}>

          <MenuItem
            icon="phone-portrait-outline"
            text="Dispositivo"
            descricao="Informações sobre seu dispositivo AXON"
            onPress={() => navigation.navigate('TelaDispositivo')}
          />

          <View style={styles.divisorMenu} />

          <MenuItem
            icon="call-outline"
            text="Contato"
            descricao="Entre em contato conosco"
            onPress={() => navigation.navigate('TelaContato')}
          />

          <View style={styles.divisorMenu} />

          <MenuItem
            icon="help-circle-outline"
            text="Ajuda"
            descricao="Encontre orientações e suporte"
            onPress={() => navigation.navigate('TelaAjuda')}
          />

        </View>

        {/* SAIR */}
        <TouchableOpacity
          style={styles.botaoSair}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Ionicons
            name="log-out-outline"
            size={21}
            color="#D66B6B"
          />

          <Text style={styles.textoSair}>
            Sair da conta
          </Text>

          <Ionicons
            name="chevron-forward"
            size={19}
            color="#D66B6B"
          />
        </TouchableOpacity>

        <Text style={styles.rodape}>
          AXON • Tecnologia e cuidado em um só lugar
        </Text>

      </ScrollView>
    </View>
  );
}

/* ITEM DO MENU */
function MenuItem({ icon, text, descricao, onPress }) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={styles.menuIconBox}>
        <Ionicons
          name={icon}
          size={22}
          color={VERDE_ESCURO}
        />
      </View>

      <View style={styles.menuInformacoes}>
        <Text style={styles.menuText}>
          {text}
        </Text>

        <Text style={styles.menuDescricao}>
          {descricao}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#A3B2AA"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F9F7',
    paddingTop: 45,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 5,
  },

  botaoMenu: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#E8F2ED',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#344B42',
  },

  espacoHeader: {
    width: 43,
  },

  scrollConteudo: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  perfilContainer: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 28,
  },

  avatarBox: {
    position: 'relative',
    marginBottom: 13,
  },

  avatar: {
    width: 105,
    height: 105,
    borderRadius: 53,
    borderWidth: 4,
    borderColor: VERDE,
    backgroundColor: '#EAF3EF',
  },

  statusAvatar: {
    position: 'absolute',
    right: 2,
    bottom: 3,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#70A58C',
    borderWidth: 3,
    borderColor: '#F5F9F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nomePerfil: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 6,
  },

  subtituloPerfil: {
    fontSize: 12,
    color: '#82938A',
    textAlign: 'center',
    lineHeight: 19,
    paddingHorizontal: 15,
  },

  tituloSecao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 13,
  },

  cardBemEstar: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E5EEE8',
    elevation: 2,
    shadowColor: '#526D60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  cardBemEstarTopo: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconeBemEstar: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  textosBemEstar: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#344B42',
    marginBottom: 4,
  },

  cardDescricao: {
    fontSize: 11,
    color: '#87968E',
  },

  divisor: {
    height: 1,
    backgroundColor: '#EDF1EE',
    marginVertical: 16,
  },

  moods: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  moodItem: {
    alignItems: 'center',
  },

  moodEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },

  moodLegenda: {
    fontSize: 10,
    color: '#82938A',
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 4,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: '#E8EFEB',
    elevation: 2,
    shadowColor: '#526D60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },

  menuIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  menuInformacoes: {
    flex: 1,
  },

  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#40564A',
    marginBottom: 4,
  },

  menuDescricao: {
    fontSize: 11,
    color: '#91A198',
  },

  divisorMenu: {
    height: 1,
    backgroundColor: '#EDF1EE',
    marginLeft: 54,
  },

  botaoSair: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7F6',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F5E4E1',
    padding: 15,
    marginBottom: 20,
  },

  textoSair: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#D66B6B',
  },

  rodape: {
    textAlign: 'center',
    color: '#A0B0A7',
    fontSize: 11,
    marginTop: 10,
  },
});
