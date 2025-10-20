import { Sidebar } from "@/components/Sidebar";
import { useRouter } from "expo-router";
import { Edit, Lock, LogOut, Mail, MapPin, Phone, User } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Perfil() {
  const router = useRouter();

  const handleLogout = () => {
    console.log("Usuário deslogado. Navegando para a tela de login.");
    setTimeout(() => {
      router.push("/login/LoginPaciente");
    }, 100); 
  };

  return (
    <View style={styles.container}>
      <Sidebar />

      <ScrollView style={styles.main} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>
          <User size={24} color="#4CAF50" /> Meu Perfil
        </Text>

        <View style={styles.grid}>
          {/* Avatar */}
          <View style={[styles.card, styles.avatarCard]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>M</Text>
            </View>
            <Text style={styles.name}>Maria Silva</Text>
            <Text style={styles.subtitle}>Paciente desde 2024</Text>
            <TouchableOpacity style={styles.buttonOutline}>
              <Edit size={16} color="#4CAF50" />
              <Text style={styles.buttonOutlineText}>Editar Foto</Text>
            </TouchableOpacity>
          </View>

          {/* Informações e Segurança */}
          <View style={styles.infoColumn}>
            {/* Informações Pessoais */}
            <View style={styles.card}>
              <Text style={styles.cardHeader}>Informações Pessoais</Text>

              <View style={styles.infoItem}>
                <User size={20} color="#4CAF50" style={{ marginRight: 10 }} />
                <View>
                  <Text style={styles.infoLabel}>Nome Completo</Text>
                  <Text style={styles.infoValue}>Maria Silva dos Santos</Text>
                </View>
              </View>

              <View style={styles.infoItem}>
                <Mail size={20} color="#4CAF50" style={{ marginRight: 10 }} />
                <View>
                  <Text style={styles.infoLabel}>E-mail</Text>
                  <Text style={styles.infoValue}>maria.silva@email.com</Text>
                </View>
              </View>

              <View style={styles.infoItem}>
                <Phone size={20} color="#4CAF50" style={{ marginRight: 10 }} />
                <View>
                  <Text style={styles.infoLabel}>Telefone</Text>
                  <Text style={styles.infoValue}>(11) 98765-4321</Text>
                </View>
              </View>

              <View style={styles.infoItem}>
                <MapPin size={20} color="#4CAF50" style={{ marginRight: 10 }} />
                <View>
                  <Text style={styles.infoLabel}>Endereço</Text>
                  <Text style={styles.infoValue}>Rua das Flores, 123 - São Paulo, SP</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.buttonPrimary}>
                <Edit size={16} color="#fff" />
                <Text style={styles.buttonPrimaryText}>Editar Informações</Text>
              </TouchableOpacity>
            </View>

            {/* Segurança */}
            <View style={styles.card}>
              <Text style={styles.cardHeader}>Segurança</Text>

              <TouchableOpacity style={styles.buttonOutlineFull}>
                <Lock size={16} color="#4CAF50" />
                <Text style={styles.buttonOutlineTextFull}>Alterar Senha</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.buttonDestructive} onPress={handleLogout}>
                <LogOut size={16} color="#D32F2F" />
                <Text style={styles.buttonDestructiveText}>Sair da Conta</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#FAFAFA" },
  main: { flex: 1 },
  title: { fontSize: 24, fontWeight: "bold", color: "#4CAF50", marginBottom: 20 },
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
  avatarCard: { alignItems: "center" },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#4CAF50",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: { fontSize: 40, color: "#fff", fontWeight: "bold" },
  name: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#777", marginBottom: 12 },
  buttonOutline: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4CAF50",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  buttonOutlineText: { color: "#4CAF50", marginLeft: 6 },
  infoColumn: { flex: 1, marginLeft: 12 },
  cardHeader: { fontSize: 16, fontWeight: "bold", color: "#4CAF50", marginBottom: 12 },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#E8F5E9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  infoLabel: { fontSize: 12, color: "#555" },
  infoValue: { fontSize: 14, fontWeight: "600" },
  buttonPrimary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 10,
    justifyContent: "center",
    marginTop: 8,
  },
  buttonPrimaryText: { color: "#fff", marginLeft: 6, fontWeight: "600" },
  buttonOutlineFull: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4CAF50",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  buttonOutlineTextFull: { color: "#4CAF50", marginLeft: 6, fontWeight: "500" },
  buttonDestructive: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D32F2F",
    borderRadius: 10,
    padding: 10,
    justifyContent: "center",
  },
  buttonDestructiveText: { color: "#D32F2F", marginLeft: 6, fontWeight: "500" },
});
