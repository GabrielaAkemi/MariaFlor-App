import { useRouter } from "expo-router";
import { UserCircle } from "lucide-react-native";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CadastroFuncionario() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    cargo: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const handleSubmit = () => {
    if (formData.senha !== formData.confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }

    Alert.alert("Sucesso", "Cadastro enviado! Aguarde aprovação.");
    setTimeout(() => router.push("/login/LoginFuncionario"), 2000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <UserCircle size={36} color="#388e3c" />
        <Text style={styles.title}>Cadastro de Funcionário</Text>
        <Text style={styles.subtitle}>Preencha suas informações</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          value={formData.nome}
          onChangeText={(text) => setFormData({ ...formData, nome: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="CPF"
          value={formData.cpf}
          onChangeText={(text) => setFormData({ ...formData, cpf: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Cargo/Função"
          value={formData.cargo}
          onChangeText={(text) => setFormData({ ...formData, cargo: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Email corporativo"
          value={formData.email}
          onChangeText={(text) => setFormData({ ...formData, email: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={formData.senha}
          onChangeText={(text) => setFormData({ ...formData, senha: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar Senha"
          secureTextEntry
          value={formData.confirmarSenha}
          onChangeText={(text) => setFormData({ ...formData, confirmarSenha: text })}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Enviar Cadastro</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, backgroundColor: "#f9f9f9" },
  header: { alignItems: "center", marginBottom: 24 },
  title: { fontSize: 24, fontWeight: "700", color: "#388e3c", marginTop: 8 },
  subtitle: { fontSize: 16, color: "#555" },
  form: { width: "100%" },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  button: { backgroundColor: "#388e3c", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 12 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
