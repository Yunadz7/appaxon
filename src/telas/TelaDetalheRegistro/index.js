
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function DetalheRegistro({ navigation, route }) {
  const { registro } = route.params;

  const ansiedade = Number(registro.ansiedade) || 0;

  const nivelAnsiedade =
    ansiedade >= 7 ? 'Alta' :
    ansiedade >= 4 ? 'Moderada' : 'Baixa';

  const corAnsiedade =
    ansiedade >= 7 ? '#E76F75' :
    ansiedade >= 4 ? '#D69B45' : '#547F70';

  const energia =
    registro.energia == 3 ? 'Alta' :
    registro.energia == 2 ? 'Média' : 'Baixa';

  const medicacao =
    registro.medicacao == 1 || registro.medicacao === 'Sim'
      ? 'Sim'
      : 'Não';

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={22} color="#547F70" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Detalhes do registro</Text>

          <View style={styles.headerSpace} />
        </View>

        {/* INTRODUÇÃO */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons name="document-text-outline" size={27} color="#547F70" />
          </View>

          <Text style={styles.title}>Seu registro</Text>
          <Text style={styles.subtitle}>
            Confira as informações registradas sobre seu bem-estar.
          </Text>
        </View>

        {/* CARD PRINCIPAL */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardSubtitle}>INFORMAÇÕES DO DIA</Text>
              <Text style={styles.cardTitle}>Como você estava?</Text>
            </View>

            <View style={styles.cardIcon}>
              <Ionicons name="heart-outline" size={23} color="#547F70" />
            </View>
          </View>

          {/* HUMOR */}
          <View style={styles.moodSection}>
            <Text style={styles.label}>Humor registrado</Text>

            <View style={styles.moodBadge}>
              <Ionicons name="happy-outline" size={19} color="#547F70" />
              <Text style={styles.moodText}>
                {registro.emocoes || 'Não informado'}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* ANSIEDADE */}
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={[styles.infoIcon, { backgroundColor: '#FCEEEF' }]}>
                <Ionicons name="pulse-outline" size={21} color="#D96B75" />
              </View>

              <View>
                <Text style={styles.infoTitle}>Ansiedade</Text>
                <Text style={styles.infoDescription}>{nivelAnsiedade}</Text>
              </View>
            </View>

            <Text style={[styles.infoValue, { color: corAnsiedade }]}>
              {registro.ansiedade ?? 0}/10
            </Text>
          </View>

          <View style={styles.divider} />

          {/* ENERGIA */}
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={[styles.infoIcon, { backgroundColor: '#FFF5E5' }]}>
                <Ionicons name="flash-outline" size={21} color="#D69B45" />
              </View>

              <View>
                <Text style={styles.infoTitle}>Energia</Text>
                <Text style={styles.infoDescription}>Nível de disposição</Text>
              </View>
            </View>

            <Text style={styles.infoValue}>{energia}</Text>
          </View>

          <View style={styles.divider} />

          {/* MEDICAÇÃO */}
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={[styles.infoIcon, { backgroundColor: '#EDF3FF' }]}>
                <Ionicons name="medical-outline" size={21} color="#7189C9" />
              </View>

              <View>
                <Text style={styles.infoTitle}>Medicação</Text>
                <Text style={styles.infoDescription}>Uso informado</Text>
              </View>
            </View>

            <Text style={styles.infoValue}>{medicacao}</Text>
          </View>

          {/* OBSERVAÇÕES */}
          <View style={styles.observations}>
            <View style={styles.observationsHeader}>
              <Ionicons name="chatbox-ellipses-outline" size={20} color="#547F70" />
              <Text style={styles.observationsTitle}>Observações</Text>
            </View>

            <Text style={styles.observationsText}>
              {registro.observacoes || 'Nenhuma observação foi adicionada.'}
            </Text>
          </View>

          {/* DATA */}
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={17} color="#547F70" />
            <Text style={styles.dateText}>
              {registro.data_formatada || registro.data_registro}
            </Text>
          </View>
        </View>

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <Ionicons name="shield-checkmark-outline" size={17} color="#547F70" />
          <Text style={styles.footerText}>
            Suas informações ajudam a acompanhar seu bem-estar.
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
  },

  scroll: {
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 50,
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
    fontSize: 18,
    fontWeight: '700',
    color: '#29483D',
  },

  headerSpace: {
    width: 43,
  },

  intro: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },

  introIcon: {
    width: 52,
    height: 52,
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

  card: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 21,
    elevation: 3,
    shadowColor: '#547F70',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  cardSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9AA9A1',
    letterSpacing: 1.2,
    marginBottom: 6,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#29483D',
  },

  cardIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#EAF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  moodSection: {
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#87958E',
    marginBottom: 10,
  },

  moodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EAF3EF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 8,
  },

  moodText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#547F70',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEF2EF',
    marginVertical: 15,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  infoIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#344B40',
  },

  infoDescription: {
    fontSize: 11,
    color: '#9AA69F',
    marginTop: 4,
  },

  infoValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#344B40',
  },

  observations: {
    backgroundColor: '#F3F7F5',
    borderRadius: 16,
    padding: 15,
    marginTop: 24,
  },

  observationsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  observationsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#547F70',
  },

  observationsText: {
    fontSize: 14,
    color: '#64766C',
    lineHeight: 22,
  },

  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 22,
  },

  dateText: {
    fontSize: 12,
    color: '#89978F',
    fontWeight: '600',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 22,
    paddingHorizontal: 25,
  },

  footerText: {
    fontSize: 11,
    color: '#89978F',
    textAlign: 'center',
  },
});
