import { useRouter } from 'expo-router'; // <--- 1. Importação da navegação
import { Leaf, UserCircle, Users } from "lucide-react-native";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Definição de constantes de cores para clareza (mantendo seus valores originais)
const PRIMARY_COLOR = "#2e7d32";
const SECONDARY_COLOR = "#388e3c";
const SECONDARY_BG_ALPHA = "rgba(56, 142, 60, 0.1)"; // Cor de fundo do ícone Funcionário

export default function CadastroEscolha() {
  const router = useRouter(); // <--- 2. Inicialização do router

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../assets/images/logo/logo-verde.png")} 
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.header}>
        <Leaf color={PRIMARY_COLOR} size={30} />
        <Text style={styles.title}>Bem-vindo à MariaFlor</Text>
      </View>

      <Text style={styles.subtitle}>
        Escolha o tipo de cadastro para continuar
      </Text>

      {/* Card Paciente: Adicionado navegação */}
      <TouchableOpacity 
        style={styles.card} 
        activeOpacity={0.8}
        onPress={() => router.push('//Pacientes/CadastroPaciente')} // Rota de exemplo
      >
        <View style={styles.iconContainer}>
          <Users color={PRIMARY_COLOR} size={36} />
        </View>
        <Text style={styles.cardTitle}>Sou Paciente</Text>
        <Text style={styles.cardDescription}>
          Cadastro para pacientes que buscam tratamento com cannabis medicinal
        </Text>
        <View style={styles.checklist}>
          <Text style={styles.checkItem}>✓ Acesso a produtos medicinais</Text>
          <Text style={styles.checkItem}>✓ Acompanhamento personalizado</Text>
          <Text style={styles.checkItem}>✓ Informações sobre tratamentos</Text>
          <Text style={styles.checkItem}>✓ Comunidade de apoio</Text>
        </View>
        <View style={styles.button}>
          <Text style={styles.buttonText}>Cadastrar como Paciente</Text>
        </View>
      </TouchableOpacity>

      {/* Card Funcionário: Adicionado navegação e refatorado estilos inline */}
      <TouchableOpacity 
        style={[styles.card, styles.cardFuncionario]}
        activeOpacity={0.8}
        onPress={() => router.push('/Funcionarios/CadastroFuncionario')} // Rota de exemplo
      >
        <View style={styles.iconContainerFuncionario}> {/* Estilo dedicado */}
          <UserCircle color={SECONDARY_COLOR} size={36} />
        </View>
        <Text style={styles.cardTitleFuncionario}>Sou Funcionário</Text> {/* Estilo dedicado */}
        <Text style={styles.cardDescription}>
          Cadastro para membros da equipe e colaboradores
        </Text>
        <View style={styles.checklist}>
          <Text style={styles.checkItemFuncionario}>✓ Gestão de pacientes</Text>
          <Text style={styles.checkItemFuncionario}>✓ Controle de estoque</Text>
          <Text style={styles.checkItemFuncionario}>✓ Aprovação de cadastros</Text>
          <Text style={styles.checkItemFuncionario}>✓ Acompanhamento de pedidos</Text>
        </View>
        <View style={styles.buttonFuncionario}> {/* Estilo dedicado */}
          <Text style={styles.buttonText}>Cadastrar como Funcionário</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f9f9f9",
    alignItems: "center",
    padding: 24,
    // paddingBottom: 30, // Opcional: garantir um pouco de espaço extra abaixo do último card
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: PRIMARY_COLOR,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  cardFuncionario: {
    // Mantido, mas não é estritamente necessário se não for para borda/cor de fundo
    // Você pode querer adicionar um leve contraste aqui se necessário
  },
  
  // Estilo Base do Ícone (Paciente)
  iconContainer: {
    backgroundColor: "rgba(46, 125, 50, 0.1)", // Seu valor original
    padding: 12,
    borderRadius: 50,
    marginBottom: 12,
  },
  // Estilo do Ícone (Funcionário) - Substitui o estilo inline
  iconContainerFuncionario: {
    backgroundColor: SECONDARY_BG_ALPHA, // Seu valor original de "rgba(56, 142, 60, 0.1)"
    padding: 12,
    borderRadius: 50,
    marginBottom: 12,
  },
  
  // Estilo Base do Título (Paciente)
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: PRIMARY_COLOR,
    marginBottom: 6,
  },
  // Estilo do Título (Funcionário) - Substitui o estilo inline
  cardTitleFuncionario: {
    fontSize: 20,
    fontWeight: "600",
    color: SECONDARY_COLOR,
    marginBottom: 6,
  },
  
  cardDescription: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 12,
  },
  checklist: {
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  
  // Estilo Base da Checklist (Paciente)
  checkItem: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    marginVertical: 2,
  },
  // Estilo da Checklist (Funcionário) - Corrigido para consistência
  checkItemFuncionario: {
    fontSize: 14,
    color: SECONDARY_COLOR, // Usa a cor secundária para os checks
    marginVertical: 2,
  },
  
  // Estilo Base do Botão (Paciente)
  button: {
    width: "100%",
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  // Estilo do Botão (Funcionário) - Substitui o estilo inline
  buttonFuncionario: {
    width: "100%",
    backgroundColor: SECONDARY_COLOR,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});