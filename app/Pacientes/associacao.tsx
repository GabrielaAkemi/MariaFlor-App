import { Sidebar } from "@/components/Sidebar";
import { Building2, FileText, Heart, Users } from "lucide-react-native";
import React from "react";
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Associacao() {
  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main} contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <Building2 size={36} color="#4CAF50" style={{ marginRight: 10 }} />
          <Text style={styles.title}>A Associação</Text>
        </View>

        {/* Introdução */}
        <View style={[styles.card, styles.introCard]}>
          <Text style={styles.text}>
            Constituída em <Text style={{ fontWeight: "bold" }}>2020</Text>, a Associação Canábica Maria Flor nasceu com a missão de acolher famílias e garantir acesso digno ao tratamento com cannabis medicinal.
          </Text>
          <Text style={styles.text}>
            Somos uma organização sem fins lucrativos, dedicada à promoção da saúde, bem-estar e qualidade de vida através da cannabis terapêutica, sempre pautados pela ciência, ética e empatia.
          </Text>
        </View>

        {/* Cards missão, visão, valores */}
        <View style={styles.grid}>
          <View style={styles.card}>
            <View style={styles.iconCirclePrimary}>
              <Heart size={20} color="#4CAF50" />
            </View>
            <Text style={styles.cardTitle}>Nossa Missão</Text>
            <Text style={styles.text}>
              Promover o acesso à cannabis medicinal de qualidade, oferecendo acolhimento, informação e suporte a pacientes e familiares.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.iconCircleAccent}>
              <Users size={20} color="#FF9800" />
            </View>
            <Text style={[styles.cardTitle, { color: "#FF9800" }]}>Nossa Visão</Text>
            <Text style={styles.text}>
              Ser referência nacional em cannabis medicinal, transformando vidas através da ciência e do cuidado humanizado.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.iconCircleSoft}>
              <FileText size={20} color="#81C784" />
            </View>
            <Text style={[styles.cardTitle, { color: "#81C784" }]}>Nossos Valores</Text>
            <Text style={styles.text}>
              Empatia, gratidão, dedicação à ciência, qualidade de vida e construção de comunidade.
            </Text>
          </View>
        </View>

        {/* Estrutura e Transparência */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            <FileText size={20} color="#4CAF50" /> Estrutura e Transparência
          </Text>
          <Text style={styles.text}>
            Como associação sem fins lucrativos, atuamos em total conformidade com a legislação brasileira e mantemos transparência absoluta em todas as nossas operações.
          </Text>
          <Text style={styles.text}>
            Nosso estatuto define direitos, deveres e a estrutura organizacional da associação, garantindo segurança jurídica para todos os associados.
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#4CAF50" }]}
            onPress={() => Linking.openURL('/estatuto.pdf')}
          >
            <FileText size={16} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.buttonText}>Visualizar Estatuto (PDF)</Text>
          </TouchableOpacity>
        </View>

        {/* Call to Action */}
        <View style={[styles.card, styles.ctaCard]}>
          <Text style={[styles.ctaTitle, { color: "#FF9800" }]}>💚 Juntos pela Cannabis Medicinal</Text>
          <Text style={[styles.text, { textAlign: "center" }]}>
            Mais do que uma associação, somos uma família unida pelo propósito de transformar vidas através da cannabis medicinal. Cada membro contribui para um movimento maior: o direito à saúde, ao acolhimento e à dignidade.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#FAFAFA" },
  main: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 32, fontWeight: "bold", color: "#4CAF50" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  introCard: { backgroundColor: "#E8F5E9" },
  text: { fontSize: 16, lineHeight: 24, color: "#333", marginBottom: 8 },
  iconCirclePrimary: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#C8E6C9",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  iconCircleAccent: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFE0B2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  iconCircleSoft: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DCEDC8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#4CAF50" },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  ctaCard: { backgroundColor: "#FFF3E0", alignItems: "center", textAlign: "center" },
  ctaTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
