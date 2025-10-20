import { useRouter } from "expo-router";
import { ArrowRight, Leaf, Sparkles } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Import Sidebar
import { Sidebar } from "@/components/Sidebar";

export default function PorQueCannabis() {
  const router = useRouter();

  const benefits = [
    {
      title: "Anti-inflamatório Natural",
      description:
        "Reduz inflamações crônicas sem os efeitos colaterais de medicamentos tradicionais",
    },
    {
      title: "Alívio da Dor",
      description:
        "Eficaz no tratamento de dores crônicas, neuropáticas e oncológicas",
    },
    {
      title: "Controle de Convulsões",
      description:
        "Comprovada eficácia em epilepsias resistentes a tratamentos convencionais",
    },
    {
      title: "Ansiedade e Depressão",
      description:
        "Ajuda a regular o humor e reduzir sintomas de ansiedade e depressão",
    },
    {
      title: "Qualidade do Sono",
      description: "Melhora significativa na qualidade e duração do sono",
    },
    {
      title: "Neuroproteção",
      description:
        "Propriedades neuroprotetoras para doenças degenerativas",
    },
  ];

  return (
    <View style={styles.fullContainer}>
      {/* Sidebar */}
      <Sidebar />

      <ScrollView style={styles.container}>
        {/* Título principal */}
        <View style={styles.header}>
          <Leaf color="#2E7D32" size={36} />
          <Text style={styles.headerTitle}>Por que a Cannabis faz bem</Text>
        </View>

        {/* Texto introdutório */}
        <View style={styles.introCard}>
          <Text style={styles.introText}>
            As propriedades terapêuticas da cannabis derivam de seus mais de{" "}
            <Text style={styles.bold}>100 fitocanabinóides</Text> – compostos
            antioxidantes naturais com efeitos terapêuticos comprovados
            cientificamente.
          </Text>

          <Text style={styles.subText}>
            Esses compostos interagem com o sistema endocanabinoide do corpo
            humano, responsável por regular funções vitais como dor, humor,
            apetite, sono e resposta imunológica.
          </Text>
        </View>

        {/* Benefícios */}
        <View style={styles.sectionTitle}>
          <Sparkles color="#2E7D32" size={22} />
          <Text style={styles.sectionTitleText}>
            Principais Benefícios Terapêuticos
          </Text>
        </View>

        <View style={styles.grid}>
          {benefits.map((b, i) => (
            <View key={i} style={styles.benefitCard}>
              <View style={styles.benefitHeader}>
                <View style={styles.bullet} />
                <Text style={styles.benefitTitle}>{b.title}</Text>
              </View>
              <Text style={styles.benefitDesc}>{b.description}</Text>
            </View>
          ))}
        </View>

        {/* Card final */}
        <View style={styles.finalCard}>
          <Text style={styles.finalTitle}>Ciência e Evidências</Text>
          <Text style={styles.finalText}>
            Milhares de estudos científicos ao redor do mundo comprovam a eficácia
            terapêutica da cannabis medicinal. A Organização Mundial da Saúde
            (OMS) reconhece oficialmente seus benefícios para diversas condições
            de saúde.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/Pacientes/patologias")}
          >
            <Text style={styles.buttonText}>Ver Patologias Tratáveis</Text>
            <ArrowRight color="#fff" size={16} />
          </TouchableOpacity>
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
    gap: 10,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
    flex: 1,
    flexWrap: "wrap",
  },
  introCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  introText: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    marginBottom: 8,
  },
  bold: {
    fontWeight: "bold",
    color: "#1B5E20",
  },
  subText: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
  sectionTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitleText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  benefitCard: {
    width: "48%",
    backgroundColor: "#F9F9F9",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  benefitHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2E7D32",
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  benefitDesc: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
  finalCard: {
    backgroundColor: "#F3E5F5",
    borderRadius: 12,
    padding: 18,
    marginTop: 10,
    alignItems: "center",
  },
  finalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7B1FA2",
    marginBottom: 8,
  },
  finalText: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 20,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7B1FA2",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    gap: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
