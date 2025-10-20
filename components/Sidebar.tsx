import { usePathname, useRouter } from "expo-router";
import {
    BookOpen,
    Building2,
    Heart,
    Leaf,
    Menu,
    PawPrint,
    ShoppingBag,
    Stethoscope,
    User,
    X,
} from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  
  // Posição inicial fora da tela (width * 0.7). Este é o valor da translação.
  const slideAnim = useRef(new Animated.Value(width * 0.7)).current;

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      // Animação para 0 (aberto, sem translação) ou volta para a distância total (fechado)
      toValue: isOpen ? width * 0.7 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
    setIsOpen(!isOpen);
  };

  const menuItems = [
    // ROTAS PREFIXADAS COM /Pacientes (P maiúsculo, conforme sua estrutura)
    { icon: User, label: "Perfil", path: "/Pacientes/perfil" },
    { icon: ShoppingBag, label: "Produtos", path: "/Pacientes/produtos" },
    { icon: Leaf, label: "Por que a cannabis", path: "/Pacientes/porquecannabis" },
    { icon: Stethoscope, label: "Patologias tratáveis", path: "/Pacientes/patologias" },
    { icon: PawPrint, label: "Pets & Vets", path: "/Pacientes/pets" },
    { icon: Building2, label: "A Associação", path: "/Pacientes/associacao" },
    { icon: Heart, label: "Nossos Valores", path: "/Pacientes/valores" },
    { icon: BookOpen, label: "História da Maria Flor", path: "/Pacientes/historia" },
  ];

  // MUDANÇA ESSENCIAL: Inverter o sinal do translateX
  // Usamos '-slideAnim' para que o valor positivo de 'slideAnim' empurre o menu
  // para o lado esquerdo (fora da tela) e 0 puxe-o de volta.
  const animatedStyle = {
    transform: [{ translateX: slideAnim.interpolate({
      inputRange: [0, width * 0.7],
      outputRange: [0, width * 0.7],
    }) }],
  };
  
  // Para menus que abrem da direita, precisamos de uma translação negativa, então vamos corrigir a interpolação:
  const rightSideAnimatedStyle = {
    transform: [{ translateX: slideAnim.interpolate({
      inputRange: [0, width * 0.7],
      outputRange: [0, width * 0.7],
    }) }],
  };


  return (
    <>
      {/* Botão de abrir menu (CANTO SUPERIOR DIREITO) */}
      <TouchableOpacity style={styles.menuButton} onPress={toggleSidebar}>
        {isOpen ? <X size={26} color="#fff" /> : <Menu size={26} color="#fff" />}
      </TouchableOpacity>

      {/* Fundo escuro (overlay) */}
      {isOpen && (
        <TouchableWithoutFeedback onPress={toggleSidebar}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}

      {/* Sidebar animada (AGORA POSICIONADA À DIREITA com Transform) */}
      {/* CORREÇÃO: Usar o valor negativo do slideAnim para empurrar para fora da tela. */}
      {/* O valor de width * 0.7 deve ser negativo para empurrar para fora da tela à direita */}
      <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
        <View style={styles.header}>
          <Image
            source={require("../assets/images/logo/logo-verde.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>Área do Paciente</Text>
        </View>

        <ScrollView style={styles.menu}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.menuItem,
                  isActive && styles.menuItemActive,
                ]}
                onPress={() => {
                  try {
                    console.log("Attempting navigation to:", item.path);
                    router.push(item.path);
                    toggleSidebar();
                  } catch (error) {
                    console.error(`Navigation Error (Sidebar item) for path: ${item.path}`, error);
                  }
                }}
              >
                <Icon
                  size={20}
                  color={isActive ? "#fff" : "#2E7D32"}
                  style={{ marginRight: 10 }}
                />
                <Text
                  style={[
                    styles.menuText,
                    isActive && styles.menuTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <TouchableOpacity
          onPress={() => {
            try {
              console.log("Attempting navigation to: /login/LoginPaciente");
              router.push("/login/LoginPaciente");
              toggleSidebar();
            } catch (error) {
                console.error("Navigation Error (Logout) for path: /login/LoginPaciente", error);
            }
          }}
          style={styles.logoutButton}
        >
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: width * 0.7,
    backgroundColor: "#fff",
    zIndex: 50,
    elevation: 5,
    // FIX: Ancorado à direita. A animação usa 'translateX'
    right: 0, 
    // Borda na esquerda para menu que abre da direita
    borderLeftWidth: 1,
    borderColor: "#E0E0E0",
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 40,
  },
  menuButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#4CAF50",
    padding: 8,
    borderRadius: 10,
    zIndex: 100,
    elevation: 4,
  },
  header: {
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#E0E0E0",
    paddingVertical: 24,
    backgroundColor: "#F5F5F5",
  },
  logo: {
    width: 100,
    height: 60,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    fontWeight: "500",
  },
  menu: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 4,
  },
  menuItemActive: {
    backgroundColor: "#4CAF50",
  },
  menuText: {
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },
  menuTextActive: {
    color: "#fff",
  },
  logoutButton: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  logoutText: {
    color: "#666",
    fontSize: 14,
    fontWeight: "600",
  },
});
