import { useRouter } from "expo-router";
import { Leaf } from "lucide-react-native";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CadastroPaciente() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    cpf: "",
    email: "",
    telefone: "",
    endereco: "",
    senha: "",
    confirmarSenha: "",
  });

  const handleSubmit = () => {
    if (formData.senha !== formData.confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }

    Alert.alert("Sucesso", "Cadastro enviado! Aguarde confirmação por e-mail.");
    setTimeout(() => router.push("/login/LoginPaciente"), 2000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Leaf size={36} color="#2e7d32" />
        <Text style={styles.title}>Cadastro de Paciente</Text>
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
          placeholder="Idade"
          keyboardType="numeric"
          value={formData.idade}
          onChangeText={(text) => setFormData({ ...formData, idade: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="CPF"
          value={formData.cpf}
          onChangeText={(text) => setFormData({ ...formData, cpf: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Telefone"
          value={formData.telefone}
          onChangeText={(text) => setFormData({ ...formData, telefone: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={formData.email}
          onChangeText={(text) => setFormData({ ...formData, email: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Endereço"
          value={formData.endereco}
          onChangeText={(text) => setFormData({ ...formData, endereco: text })}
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
  title: { fontSize: 24, fontWeight: "700", color: "#2e7d32", marginTop: 8 },
  subtitle: { fontSize: 16, color: "#555" },
  form: { width: "100%" },
  input: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 12 },
  button: { backgroundColor: "#2e7d32", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 12 },
  buttonText: { color: "#fff", fontWeight: "600" },
});
