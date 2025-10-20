import { Sidebar } from "@/components/Sidebar";
import { BookOpen, Flower2, Gift, Heart, Sparkles, Sun, Users } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const valores = [
  {
    icon: Heart,
    title: "Empatia",
    description: "Colocamos-nos no lugar do outro, entendendo suas dores, medos e esperanças. Cada história é única e merece ser acolhida com sensibilidade e respeito.",
    color: "#F87171"
  },
  {
    icon: Sparkles,
    title: "Gratidão",
    description: "Valorizamos cada passo da jornada, cada conquista e cada pessoa que faz parte desta família. A gratidão nos mantém conectados ao que realmente importa.",
    color: "#FACC15"
  },
  {
    icon: Gift,
    title: "Doação",
    description: "Doar é mais que compartilhar recursos, é doar tempo, atenção e amor. Acreditamos no poder transformador da generosidade.",
    color: "#A78BFA"
  },
  {
    icon: Flower2,
    title: "Sintropia",
    description: "Buscamos a harmonia e o equilíbrio em tudo que fazemos. Acreditamos que a natureza tem a sabedoria que precisamos para curar e prosperar.",
    color: "#22C55E"
  },
  {
    icon: Sun,
    title: "Qualidade de Vida",
    description: "Nosso maior objetivo é proporcionar bem-estar, dignidade e qualidade de vida a cada paciente. Cada sorriso conquistado é nossa maior recompensa.",
    color: "#FB923C"
  },
  {
    icon: Users,
    title: "Comunidade",
    description: "Somos mais fortes juntos. Construímos uma rede de apoio onde todos se sentem acolhidos, ouvidos e parte de algo maior.",
    color: "#3B82F6"
  },
  {
    icon: BookOpen,
    title: "Dedicação à Ciência",
    description: "Baseamos todas as nossas práticas em evidências científicas sólidas. A ciência é nossa guia para oferecer o melhor tratamento possível.",
    color: "#6366F1"
  }
];

export default function Valores() {
  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main} contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <Heart size={36} color="#4CAF50" style={{ marginRight: 10 }} />
          <Text style={styles.title}>Nossos Valores</Text>
        </View>

        {/* Introdução */}
        <View style={[styles.card, styles.introCard]}>
          <Text style={[styles.text, { textAlign: "center" }]}>
            Os valores que guiam a <Text style={{ fontWeight: "bold" }}>MariaFlor Canábica</Text> não são apenas palavras. São princípios vivos que respiramos todos os dias, em cada decisão, em cada gesto de cuidado.
          </Text>
        </View>

        {/* Cards de Valores */}
        <View style={styles.grid}>
          {valores.map((valor, index) => {
            const Icon = valor.icon;
            return (
              <View key={index} style={styles.card}>
                <View style={[styles.iconCircle, { backgroundColor: valor.color + "33" }]}>
                  <Icon size={24} color={valor.color} />
                </View>
                <Text style={[styles.cardTitle]}>{valor.title}</Text>
                <Text style={[styles.text]}>{valor.description}</Text>
                <TouchableOpacity style={[styles.button, { borderColor: valor.color }]}>
                  <Text style={[styles.buttonText, { color: valor.color }]}>Conectar-se →</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Call to Action */}
        <View style={[styles.card, styles.ctaCard]}>
          <Text style={[styles.ctaTitle, { color: "#4CAF50" }]}>💚 Viva estes valores conosco</Text>
          <Text style={[styles.text, { textAlign: "center", marginBottom: 12 }]}>
            Mais que uma associação, somos uma comunidade movida por valores profundos. Cada pessoa que se junta à MariaFlor traz consigo estes princípios, fortalecendo nossa missão de transformar vidas através do acolhimento e da ciência.
          </Text>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#fff" }]}>
            <Text style={[styles.buttonText, { color: "#4CAF50" }]}>Faça parte desta família</Text>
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
  introCard: { backgroundColor: "#E8F5E9" },
  text: { fontSize: 16, lineHeight: 24, color: "#333", marginBottom: 8 },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonText: { fontWeight: "600" },
  ctaCard: { backgroundColor: "#E8F5E9", alignItems: "center" },
  ctaTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
