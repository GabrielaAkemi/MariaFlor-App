import { Sidebar } from "@/components/Sidebar";
import { useRouter } from "expo-router";
import { Heart, Leaf, ShoppingBag, Stethoscope } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomePaciente() {
  const router = useRouter();

  const cards = [
    {
      title: "Nossos Produtos",
      description: "Óleos e extratos de cannabis medicinal de alta qualidade",
      icon: ShoppingBag,
      color: "#4CAF50",
      path: "/produtos",
      button: "Ver Catálogo",
    },
    {
      title: "Cannabis Medicinal",
      description: "Entenda os benefícios terapêuticos dos canabinoides",
      icon: Leaf,
      color: "#81C784",
      path: "/porquecannabis",
      button: "Saiba Mais",
    },
    {
      title: "Patologias Tratáveis",
      description: "Condições que podem ser tratadas com cannabis medicinal",
      icon: Stethoscope,
      color: "#66BB6A",
      path: "/patologias",
      button: "Ver Lista Completa",
    },
    {
      title: "Nossos Valores",
      description: "Conheça os princípios que guiam a MariaFlor",
      icon: Heart,
      color: "#E57373",
      path: "/valores",
      button: "Conhecer Valores",
    },
  ];

  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Leaf size={40} color="#4CAF50" />
            <Text style={styles.title}>Bem-vindo! 🌿</Text>
            <Text style={styles.subtitle}>Seu espaço de acolhimento e bem-estar</Text>
          </View>

          <View style={styles.cardGrid}>
            {cards.map((item, index) => {
              const Icon = item.icon;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.card, { borderColor: item.color }]}
                  activeOpacity={0.8}
                  onPress={() => router.push(item.path)}
                >
                  <View style={[styles.iconCircle, { backgroundColor: `${item.color}20` }]}>
                    <Icon size={28} color={item.color} />
                  </View>
                  <Text style={[styles.cardTitle, { color: item.color }]}>{item.title}</Text>
                  <Text style={styles.cardDescription}>{item.description}</Text>

                  <TouchableOpacity
                    style={[styles.button, { backgroundColor: item.color }]}
                    onPress={() => router.push(item.path)}
                  >
                    <Text style={styles.buttonText}>{item.button}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💚 Acolhimento e Ciência</Text>
            <Text style={styles.infoText}>
              A Associação Canábica Maria Flor foi fundada com o propósito de oferecer acesso
              digno ao tratamento com cannabis medicinal, unindo ciência, empatia e dedicação ao
              bem-estar de cada paciente.
            </Text>
            <Text style={[styles.infoText, { fontWeight: "600", color: "#333" }]}>
              Aqui você encontra produtos de qualidade, informação confiável e uma comunidade
              que acolhe e apoia sua jornada de saúde.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#FAFAFA",
  },
  main: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#4CAF50",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: "#555",
    marginBottom: 12,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  infoCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: 16,
    padding: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  infoTitle: {
    fontSize: 18,
    color: "#4CAF50",
    fontWeight: "700",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },
});
