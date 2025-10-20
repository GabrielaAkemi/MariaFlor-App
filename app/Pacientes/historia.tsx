import { Sidebar } from "@/components/Sidebar";
import { BookOpen, Heart, Sparkles } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Historia() {
  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main} contentContainerStyle={{ padding: 20 }}>
        {/* Título */}
        <View style={styles.header}>
          <BookOpen size={36} color="#4CAF50" style={{ marginRight: 10 }} />
          <Text style={styles.title}>História da Maria Flor</Text>
        </View>

        {/* Card principal */}
        <View style={[styles.card, styles.cardGradient]}>
          {/* O Início */}
          <View style={{ marginBottom: 16 }}>
            <View style={styles.cardHeader}>
              <Sparkles size={24} color="#4CAF50" style={{ marginRight: 8 }} />
              <Text style={styles.cardTitle}>O Início</Text>
            </View>
            <Text style={styles.text}>
              A história da <Text style={{ fontWeight: "bold" }}>MariaFlor Canábica</Text> começa com duas mães corajosas: <Text style={{ fontWeight: "bold" }}>Cláudia Marin</Text> e <Text style={{ fontWeight: "bold" }}>Fernanda Peixoto</Text>. Unidas pela dor e pela esperança, elas embarcaram numa jornada que mudaria suas vidas e as vidas de centenas de famílias.
            </Text>
          </View>

          {/* O Milagre de Mateus */}
          <View style={{ marginBottom: 16 }}>
            <View style={styles.cardHeader}>
              <Heart size={24} color="#F44336" style={{ marginRight: 8 }} />
              <Text style={styles.cardTitle}>O Milagre de Mateus</Text>
            </View>
            <Text style={[styles.text, { marginBottom: 8 }]}>
              Mateus, filho de Cláudia, sofria com convulsões severas que nenhum tratamento convencional conseguia controlar. Após muita pesquisa e coragem, Cláudia decidiu tentar a cannabis medicinal.
            </Text>
            <Text style={styles.text}>
              O resultado foi <Text style={{ fontWeight: "bold" }}>transformador</Text>. Mateus começou a ter uma qualidade de vida que parecia impossível. As convulsões diminuíram drasticamente, ele voltou a sorrir, a brincar, a viver.
            </Text>
          </View>

          {/* Depoimento */}
          <View style={[styles.quoteCard]}>
            <Text style={[styles.text, { fontStyle: "italic" }]}>
              "Quando vi meu filho voltar a sorrir, soube que não poderia guardar isso só para nós. Outras famílias precisavam ter acesso a esse tratamento. Foi assim que nasceu a MariaFlor."
            </Text>
            <Text style={[styles.text, { fontSize: 12, marginTop: 4 }]}>— Cláudia Marin, fundadora</Text>
          </View>

          {/* Nasce a Associação */}
          <View style={{ marginVertical: 16 }}>
            <Text style={[styles.subTitle, { color: "#4CAF50" }]}>Nasce a Associação</Text>
            <Text style={[styles.text, { marginBottom: 8 }]}>
              Em <Text style={{ fontWeight: "bold" }}>2020</Text>, em meio aos desafios de uma pandemia global, Cláudia e Fernanda fundaram a Associação Canábica Maria Flor. O nome é uma homenagem a todas as "Marias" — mulheres fortes, mães guerreiras, cuidadoras incansáveis.
            </Text>
            <Text style={styles.text}>
              A associação nasceu de <Text style={{ fontWeight: "bold" }}>amor</Text>, <Text style={{ fontWeight: "bold" }}>coragem</Text> e <Text style={{ fontWeight: "bold" }}>dedicação à ciência</Text>. Desde então, já ajudamos centenas de famílias a terem acesso a tratamentos com cannabis medicinal de qualidade.
            </Text>
          </View>

          {/* Mais que uma Associação */}
          <View style={{ marginBottom: 16 }}>
            <Text style={[styles.subTitle, { color: "#00BFA6" }]}>Mais que uma Associação</Text>
            <Text style={styles.text}>
              Hoje, a MariaFlor é mais que uma associação — é uma <Text style={{ fontWeight: "bold" }}>comunidade</Text>, uma <Text style={{ fontWeight: "bold" }}>família</Text>, um lugar de <Text style={{ fontWeight: "bold" }}>acolhimento</Text>. Cada paciente que chega encontra não apenas medicamento, mas escuta, compreensão e esperança.
            </Text>
          </View>
        </View>

        {/* Call to Action */}
        <View style={[styles.card, styles.ctaCard]}>
          <Text style={[styles.ctaTitle, { color: "#4CAF50" }]}>🌸 Esta é a nossa história</Text>
          <Text style={[styles.text, { textAlign: "center", marginBottom: 12 }]}>
            Construída com amor, mantida com dedicação, e fortalecida por cada vida que transformamos. Obrigada por fazer parte dela.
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
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardGradient: { backgroundColor: "#E8F5E9" },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  cardTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
  subTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  text: { fontSize: 16, lineHeight: 24, color: "#333" },
  quoteCard: {
    backgroundColor: "#E8F5E9",
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
    borderRadius: 8,
    marginBottom: 16,
  },
  ctaCard: { backgroundColor: "#E8F5E9", alignItems: "center" },
  ctaTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
