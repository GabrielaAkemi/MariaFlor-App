import { useRouter } from "expo-router";
import { Leaf, UserCircle, Users } from "lucide-react-native";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.centerContent}>
          {/* LOGO */}
          <Image
            source={require("../assets/images/logo/logo-verde.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* TÍTULO */}
          <View style={styles.header}>
            <Leaf size={40} color="#3a7c59" />
            <Text style={styles.title}>Vem ser Maria</Text>
          </View>

          <Text style={styles.subtitle}>
            Uma associação de acolhimento e bem-estar através da cannabis medicinal.
          </Text>

          {/* BOTÕES */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={() => router.push("/login/LoginPaciente")}
            >
              <Users size={20} color="#fff" style={styles.icon} />
              <Text style={styles.primaryText}>Sou Paciente</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.outlineButton]}
              onPress={() => router.push("/Login/LoginFuncionario")}
            >
              <UserCircle size={20} color="#3a7c59" style={styles.icon} />
              <Text style={styles.outlineText}>Sou Funcionário</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2024 Associação Canábica Maria Flor - Acolhimento e Ciência
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8faf8",
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "space-between",
  },
  centerContent: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  logo: {
    height: 120,
    width: 200,
    marginBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: "#3a7c59",
  },
  subtitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#555",
    marginBottom: 40,
    maxWidth: 300,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: "column",
    gap: 16,
    width: "100%",
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    width: "85%",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  primaryButton: {
    backgroundColor: "#3a7c59",
  },
  outlineButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#3a7c59",
  },
  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  outlineText: {
    color: "#3a7c59",
    fontSize: 16,
    fontWeight: "600",
  },
  icon: {
    marginRight: 8,
  },
  footer: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderColor: "#d8e8da",
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#777",
    textAlign: "center",
  },
});
