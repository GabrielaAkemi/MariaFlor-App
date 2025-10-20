import { Stethoscope } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

// Import Sidebar
import { Sidebar } from "@/components/Sidebar";

export default function Patologias() {
  const patologias = [
    "Epilepsia", "Dor crônica", "AIDS", "Câncer", "Esclerose Múltipla",
    "Glaucoma", "Artrite", "AVC", "Depressão", "Parkinson", "Endometriose",
    "ELA", "Insônia", "Osteoporose", "Síndrome de Dravet", "Lennox-Gastaut",
    "TEPT", "Colite ulcerosa", "Doença de Crohn", "Anorexia", "Psoríase",
    "Diabetes", "Fibromialgia", "Alzheimer", "Ansiedade", "Autismo",
    "Dermatite", "Enxaqueca", "Esquizofrenia", "Obesidade", "Catarata",
    "Paralisia supranuclear progressiva", "Síndrome de Tourette",
    "Dependência Química", "TOC"
  ];

  const categories = [
    {
      name: "Neurológicas",
      conditions: ["Epilepsia", "Parkinson", "Alzheimer", "ELA", "Esclerose Múltipla", "Enxaqueca"]
    },
    {
      name: "Dor e Inflamação",
      conditions: ["Dor crônica", "Artrite", "Fibromialgia", "Endometriose"]
    },
    {
      name: "Saúde Mental",
      conditions: ["Depressão", "Ansiedade", "TEPT", "TOC", "Esquizofrenia", "Autismo"]
    },
    {
      name: "Oncológicas",
      conditions: ["Câncer", "Efeitos da quimioterapia"]
    }
  ];

  return (
    <View style={styles.fullContainer}>
      {/* Sidebar */}
      <Sidebar />

      <ScrollView style={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Stethoscope size={36} color="#3a7c59" />
          <Text style={styles.title}>Patologias Tratáveis</Text>
        </View>

        {/* Introdução */}
        <View style={styles.card}>
          <Text style={styles.text}>
            A cannabis medicinal tem <Text style={styles.bold}>ação comprovada</Text> em diversas patologias,
            oferecendo uma alternativa terapêutica eficaz e com menos efeitos colaterais
            que muitos tratamentos convencionais.
          </Text>
        </View>

        {/* Categorias */}
        {categories.map((category, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <View style={styles.badgeContainer}>
              {category.conditions.map((condition, i) => (
                <View key={i} style={styles.badge}>
                  <Text style={styles.badgeText}>{condition}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Todas as condições */}
        <View style={styles.card}>
          <Text style={styles.categoryTitle}>Todas as Condições Tratáveis</Text>
          <View style={styles.grid}>
            {patologias.map((patologia, index) => (
              <View key={index} style={styles.gridItem}>
                <Text style={styles.gridText}>{patologia}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Aviso final */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeText}>
            <Text style={styles.noticeHighlight}>Importante:</Text> O tratamento com cannabis medicinal deve
            sempre ser prescrito e acompanhado por um médico. Cada caso é único e requer avaliação profissional.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#3a7c59",
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
  },
  bold: {
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#f5f8f5",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3a7c59",
    marginBottom: 10,
  },
  badgeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  badge: {
    backgroundColor: "#d8efe0",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  badgeText: {
    color: "#3a7c59",
    fontWeight: "600",
    fontSize: 13,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "47%",
    backgroundColor: "#eef5ef",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  gridText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
  },
  noticeCard: {
    backgroundColor: "#e8f5e9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
  },
  noticeText: {
    color: "#555",
    textAlign: "center",
    fontSize: 15,
    lineHeight: 22,
  },
  noticeHighlight: {
    color: "#3a7c59",
    fontWeight: "700",
  },
});
