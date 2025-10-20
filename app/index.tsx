import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

// Import estático das imagens
const logoDesenho = require('../assets/images/logo/logo-desenho.png');
const logoEscrita = require('../assets/images/logo/logo-escrita.png');

const { width } = Dimensions.get('window');

// Ponto de início: -150 (metade do tamanho do logo) garante que ele comece fora da tela
const LOGO_SIZE = 180; 
const START_OFFSET = -width / 2 - LOGO_SIZE / 2; 

export default function SplashScreen() {
  const router = useRouter();

  // Inicia o desenho fora da tela à esquerda
  const logoDesenhoX = useRef(new Animated.Value(START_OFFSET)).current;
  const logoEscritaOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Definimos o valor final da animação de desenho (0 = centro)
    const finalDesenhoX = 0; 

    // O delay inicial ajuda a garantir que a tela seja montada antes de começar a animação
    const timeout = setTimeout(() => {
      Animated.sequence([
        // 1. Animação de entrada do Desenho (vem da esquerda)
        Animated.timing(logoDesenhoX, {
          toValue: finalDesenhoX,
          duration: 1200, // Duração de 1.2 segundos
          useNativeDriver: true, // Excelente para performance em transformações
        }),
        // 2. Animação de Opacidade da Escrita (aparece suavemente)
        Animated.timing(logoEscritaOpacity, {
          toValue: 1,
          duration: 1000, // Duração de 1 segundo
          useNativeDriver: true, // Excelente para performance em opacidade
        }),
      ]).start(() => {
        // Navega para a próxima tela após 500ms de visualização final
        setTimeout(() => {
            router.replace('/home'); 
        }, 500);
      });
    }, 100);

    return () => clearTimeout(timeout);
  }, [logoDesenhoX, logoEscritaOpacity, router]);

  return (
    <View style={styles.container}>
      {/* O View de alinhamento é crucial. 
        Ele garante que o Animated.Image do desenho (que se move) e a escrita (que aparece) 
        fiquem centralizados juntos. 
      */}
      <View style={styles.logoContainer}>
        <Animated.Image
          source={logoDesenho}
          style={[styles.logoDesenho, { transform: [{ translateX: logoDesenhoX }] }]}
          resizeMode="contain"
        />
        <Animated.Image
          source={logoEscrita}
          style={[styles.logoEscrita, { opacity: logoEscritaOpacity }]}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

// O componente de escrita é posicionado ABSOLUTAMENTE para que fique CENTRALIZADO 
// sob o desenho, mesmo durante a animação de translação.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    // Definimos a largura para que o translate X possa ser calculado em relação ao centro
    width: LOGO_SIZE * 2, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoDesenho: { 
    width: LOGO_SIZE, 
    height: LOGO_SIZE,
    marginBottom: 10,
  },
  logoEscrita: { 
    width: 200, 
    height: 100, 
    // Usamos position absolute para sobrepor ou centralizar em relação ao container,
    // garantindo que não haja desalinhamento durante a animação do desenho.
    position: 'absolute',
    top: LOGO_SIZE - 20, // Ajuste vertical para centralizar sob o desenho
  },
});