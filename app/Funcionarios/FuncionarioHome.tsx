import { useRouter } from "expo-router";
import { FileCheck, Package, Settings, Shield, TrendingUp, Users } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function FuncionarioHome() {
  const router = useRouter();

  const adminActions = [
    // Rota (path) removida de todos os objetos
    { icon: Package, title: "Adicionar Produtos", description: "Cadastrar novos produtos no catálogo", color: "#2e7d32" },
    { icon: TrendingUp, title: "Gerenciar Estoque", description: "Controlar entrada e saída de produtos", color: "#388e3c" },
    { icon: FileCheck, title: "Pedidos", description: "Visualizar pedidos pagos e pendentes", color: "#4caf50" },
    { icon: Settings, title: "Status de Pedidos", description: "Atualizar status de entrega", color: "#81c784" }, 
    { icon: Users, title: "Aprovar Pacientes", description: "Validar novos cadastros de pacientes", color: "#e53935" }, 
  ];

  // handleAction removido

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Shield size={36} color="#388e3c" />
        <Text style={styles.title}>Painel Administrativo</Text>
        <Text style={styles.subtitle}>MariaFlor Canábica</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={() => router.replace("/")}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.welcome}>
        Bem-vindo ao Sistema
      </Text>
      <Text style={styles.description}>
        Gerencie todas as operações da associação
      </Text>

      <View style={styles.grid}>
        {adminActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.card, { borderLeftColor: action.color }]}
              onPress={() => {}} // Ação removida
            >
              <View style={[styles.iconContainer, { backgroundColor: action.color + "20" }]}>
                <Icon size={28} color={action.color} />
              </View>
              <View>
                <Text style={styles.cardTitle}>{action.title}</Text>
                <Text style={styles.cardDescription}>{action.description}</Text>
              </View>
              
              {/* Botão Acessar - Ação removida */}
              <TouchableOpacity 
                  style={styles.cardButton} 
                  onPress={() => {}} // Ação removida
              >
                <Text style={styles.cardButtonText}>Acessar</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>📊 Resumo de Hoje</Text>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#2e7d32" }]}>12</Text>
            <Text style={styles.summaryText}>Novos Pedidos</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#388e3c" }]}>5</Text>
            <Text style={styles.summaryText}>Cadastros Pendentes</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#4caf50" }]}>8</Text>
            <Text style={styles.summaryText}>Entregas Hoje</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNumber, { color: "#e53935" }]}>3</Text>
            <Text style={styles.summaryText}>Estoque Baixo</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f9f9f9", alignItems: "center" },
  header: { width: "100%", alignItems: "center", marginBottom: 24 },
  title: { fontSize: 22, fontWeight: "700", marginTop: 8 },
  subtitle: { fontSize: 14, color: "#555" },
  logoutButton: { marginTop: 8, padding: 8, borderWidth: 1, borderColor: "#888", borderRadius: 8 },
  logoutText: { color: "#555", fontWeight: "600" }, 
  welcome: { fontSize: 20, fontWeight: "700", marginTop: 16 },
  description: { fontSize: 14, color: "#555", marginBottom: 16 },
  grid: { width: "100%", gap: 10 }, 
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginBottom: 12, borderLeftWidth: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, 
  iconContainer: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", marginRight: 10 }, 
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  cardDescription: { fontSize: 12, color: "#555", width: 150 }, 
  cardButton: { backgroundColor: "#2e7d32", padding: 8, borderRadius: 8, alignItems: "center", minWidth: 80, marginLeft: 10 }, 
  cardButtonText: { color: "#fff", fontWeight: "600", fontSize: 12 }, 
  summaryCard: { width: "100%", backgroundColor: "#fff", borderRadius: 12, padding: 16, marginTop: 16 },
  summaryTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  summaryGrid: { flexDirection: "row", justifyContent: "space-between" },
  summaryItem: { alignItems: "center", flex: 1 },
  summaryNumber: { fontSize: 20, fontWeight: "700" },
  summaryText: { fontSize: 12, color: "#555" },
});
