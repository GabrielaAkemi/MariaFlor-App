import {
  Plus,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// 1. Importar o Sidebar (ajuste o caminho se for diferente)
import { Sidebar } from "@/components/Sidebar";

const { width } = Dimensions.get("window");

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  concentration: string;
  size: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Óleo CBD Full Spectrum",
    description: "Óleo de CBD de espectro completo, ideal para dores e ansiedade",
    price: 280,
    concentration: "1000mg CBD",
    size: "30ml",
    category: "CBD",
  },
  {
    id: 2,
    name: "Óleo THC:CBD 1:1",
    description: "Balanço perfeito entre THC e CBD para tratamento completo",
    price: 350,
    concentration: "500mg THC / 500mg CBD",
    size: "30ml",
    category: "THC+CBD",
  },
  {
    id: 3,
    name: "Óleo CBD Isolado",
    description: "CBD puro, sem THC, ideal para quem precisa de segurança extra",
    price: 250,
    concentration: "1500mg CBD",
    size: "30ml",
    category: "CBD",
  },
  {
    id: 4,
    name: "Óleo CBG Premium",
    description: "Canabigerol de alta pureza, propriedades anti-inflamatórias",
    price: 380,
    concentration: "800mg CBG",
    size: "30ml",
    category: "CBG",
  },
  {
    id: 5,
    name: "Óleo THC Medicinal",
    description: "Concentração terapêutica de THC para casos específicos",
    price: 420,
    concentration: "1000mg THC",
    size: "30ml",
    category: "THC",
  },
  {
    id: 6,
    name: "Óleo CBD Kids",
    description: "Formulação especial para crianças, sabor neutro",
    price: 290,
    concentration: "500mg CBD",
    size: "30ml",
    category: "CBD",
  },
];

export default function Produtos() {
  const [cart, setCart] = useState<number[]>([]);

  const addToCart = (productId: number, productName: string) => {
    setCart([...cart, productId]);
    Alert.alert("Produto adicionado 🛒", `${productName} foi adicionado ao carrinho.`);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      CBD: "#4CAF50",
      "THC+CBD": "#9C27B0",
      CBG: "#03A9F4",
      THC: "#F44336",
    };
    return colors[category] || "#999";
  };

  return (
    <View style={styles.fullContainer}>
      <Sidebar />

      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <ShoppingBag color="#2E7D32" size={24} />
            <Text style={styles.title}>Nossos Produtos</Text>
          </View>
          <Text style={styles.subtitle}>
            Óleos medicinais de alta qualidade, produzidos com dedicação
          </Text>
        </View>

        {/* Products Grid */}
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <View key={product.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: getCategoryColor(product.category) },
                  ]}
                >
                  <Text style={styles.badgeText}>{product.category}</Text>
                </View>
                <View style={styles.cardHeaderRight}>
                  <Text style={styles.sizeText}>{product.size}</Text>
                  <Text style={styles.concentrationText}>{product.concentration}</Text>
                </View>
              </View>

              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productDesc}>{product.description}</Text>

              <View style={styles.priceBox}>
                <Text style={styles.priceLabel}>Valor</Text>
                <Text style={styles.priceValue}>
                  R$ {product.price}{" "}
                  <Text style={styles.priceUnit}>/unidade</Text>
                </Text>
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={() => addToCart(product.id, product.name)}
              >
                <Plus color="#fff" size={14} />
                <Text style={styles.addButtonText}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Aviso */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeText}>
            <Text style={{ fontWeight: "bold", color: "#333" }}>Atenção:</Text>{" "}
            Todos os produtos requerem prescrição médica. Os valores são
            referentes à contribuição associativa mensal.
          </Text>
        </View>
      </ScrollView>

      {/* Carrinho flutuante */}
      <TouchableOpacity style={styles.floatingCartButton}>
        <ShoppingCart color="#fff" size={20} />
        {cart.length > 0 && (
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cart.length}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  fullContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 16,
  },
  header: {
    marginTop: 32, // espaço extra do topo para “Nossos Produtos”
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  subtitle: {
    fontSize: 12,
    color: "#666",
  },
  productsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    padding: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 10,
  },
  cardHeaderRight: {
    alignItems: "flex-end",
  },
  sizeText: {
    fontSize: 10,
    color: "#666",
  },
  concentrationText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  productName: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
    color: "#333",
  },
  productDesc: {
    fontSize: 11,
    color: "#666",
    marginBottom: 6,
  },
  priceBox: {
    backgroundColor: "#E8F5E9",
    borderRadius: 8,
    padding: 6,
    marginBottom: 6,
  },
  priceLabel: {
    fontSize: 10,
    color: "#777",
  },
  priceValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  priceUnit: {
    fontSize: 10,
    color: "#777",
    fontWeight: "normal",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2E7D32",
    borderRadius: 8,
    paddingVertical: 6,
    gap: 4,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 11,
  },
  noticeCard: {
    backgroundColor: "#F0F0F0",
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
  },
  noticeText: {
    fontSize: 10,
    color: "#555",
    textAlign: "center",
  },
  floatingCartButton: {
    position: "absolute",
    bottom: 16,
    right: 16,
    backgroundColor: "#9C27B0",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  cartBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#D32F2F",
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});
