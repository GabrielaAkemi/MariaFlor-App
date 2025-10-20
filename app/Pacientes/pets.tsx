import { Sidebar } from "@/components/Sidebar"; // Corrigido para Named Import: { Sidebar }
import { useRouter } from "expo-router";
import { Heart, PawPrint, Stethoscope } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Pets() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main} contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <PawPrint size={36} color="#4CAF50" style={{ marginRight: 10 }} />
          <Text style={styles.title}>Pets & Vets</Text>
        </View>

        {/* Introdução */}
        <View style={[styles.card, styles.introCard]}>
          <Text style={styles.text}>
            Os benefícios dos canabinoides se estendem também aos{" "}
            <Text style={{ fontWeight: "bold" }}>animais de estimação</Text>. Assim como nos humanos, 
            os pets possuem um sistema endocanabinoide que pode se beneficiar do tratamento com cannabis medicinal.
          </Text>
          <Text style={styles.text}>
            A cannabis veterinária tem ajudado cães, gatos e outros animais no tratamento de dores crônicas, 
            ansiedade, convulsões, inflamações e até mesmo no suporte durante tratamentos oncológicos.
          </Text>
        </View>

        {/* Cards principais */}
        <View style={styles.grid}>
          {/* Benefícios para Pets */}
          <View style={styles.card}>
            <View style={styles.iconCirclePrimary}>
              <Heart size={20} color="#4CAF50" />
            </View>
            <Text style={styles.cardTitle}>Benefícios para Pets</Text>
            <View style={styles.list}>
              {[
                "Alívio de dores crônicas e artrite",
                "Redução de ansiedade e estresse",
                "Controle de convulsões e epilepsia",
                "Melhora do apetite",
                "Suporte em tratamentos oncológicos",
                "Propriedades anti-inflamatórias",
              ].map((item, index) => (
                <View key={index} style={styles.listItem}>
                  <Text style={styles.check}>✓</Text>
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Para Veterinários */}
          <View style={styles.card}>
            <View style={styles.iconCircleAccent}>
              <Stethoscope size={20} color="#FF9800" />
            </View>
            <Text style={[styles.cardTitle, { color: "#FF9800" }]}>Para Veterinários</Text>
            <Text style={[styles.text, { marginBottom: 12 }]}>
              Se você é veterinário ou tratador e gostaria de conhecer mais sobre cannabis medicinal veterinária, 
              ou deseja fazer parte da nossa rede de profissionais parceiros, entre em contato conosco.
            </Text>
            <TouchableOpacity style={[styles.button, { backgroundColor: "#FF9800" }]}>
              <Text style={styles.buttonText}>Sou veterinário - Quero me cadastrar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Call to Action */}
        <View style={[styles.card, styles.ctaCard]}>
          <Text style={styles.ctaTitle}>🐾 Quer saber mais sobre cannabis para pets?</Text>
          <Text style={[styles.text, { marginBottom: 12 }]}>
            Nossa equipe está preparada para orientar tutores e veterinários sobre o uso seguro e eficaz da cannabis medicinal em animais de estimação.
          </Text>
          <TouchableOpacity style={[styles.buttonOutline]}>
            <Text style={styles.buttonOutlineText}>Fale com a Maria Flor</Text>
          </TouchableOpacity>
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
  introCard: {
    backgroundColor: "#E8F5E9",
  },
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
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#4CAF50" },
  list: { marginLeft: 4 },
  listItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 6 },
  check: { color: "#4CAF50", marginRight: 6, fontWeight: "bold" },
  listText: { color: "#555", fontSize: 14 },
  button: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  ctaCard: { backgroundColor: "#E8F5E9", alignItems: "center", textAlign: "center" },
  ctaTitle: { fontSize: 20, fontWeight: "bold", color: "#4CAF50", marginBottom: 8 },
  buttonOutline: {
    borderWidth: 1,
    borderColor: "#4CAF50",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  buttonOutlineText: { color: "#4CAF50", fontWeight: "600", textAlign: "center" },
});
