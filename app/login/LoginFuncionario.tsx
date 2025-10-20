import { useRouter } from "expo-router";
import { Lock, Mail, Shield } from "lucide-react-native";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginFuncionario() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert("Campos obrigatórios", "Por favor, preencha todos os campos.");
      return;
    }

    Alert.alert("Acesso autorizado 🔐", "Bem-vindo à área administrativa.");
    setTimeout(() => router.push("/Funcionarios/FuncionarioHome"), 1000);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Shield size={36} color="#388e3c" />
        <Text style={styles.title}>Área do Funcionário</Text>
        <Text style={styles.subtitle}>Acesso restrito à equipe administrativa</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Mail size={20} color="#888" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Email corporativo"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Lock size={20} color="#888" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Acessar Sistema</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/Funcionarios/CadastroFuncionario")}>
          <Text style={styles.link}>Solicitar cadastro</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={styles.link}>← Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, backgroundColor: "#f9f9f9", alignItems: "center" },
  header: { alignItems: "center", marginBottom: 24 },
  title: { fontSize: 24, fontWeight: "700", color: "#388e3c", marginTop: 8 },
  subtitle: { fontSize: 16, color: "#555", marginBottom: 16 },
  form: { width: "100%" },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 12, marginBottom: 12, paddingHorizontal: 12 },
  icon: { marginRight: 8 },
  input: { flex: 1, height: 48 },
  button: { backgroundColor: "#388e3c", padding: 14, borderRadius: 12, alignItems: "center", marginTop: 12 },
  buttonText: { color: "#fff", fontWeight: "600" },
  link: { textAlign: "center", marginTop: 12, color: "#388e3c" },
});
