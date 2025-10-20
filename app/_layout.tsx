import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// Assumindo que você usa este arquivo de cores em outras partes do seu projeto
import { Colors } from '@/constants/theme';


export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;
  
  // Define as cores específicas do seu tema
  const headerBackgroundColor = colorScheme === 'dark' ? Colors.dark.background : Colors.light.background;
  const headerTintColor = colorScheme === 'dark' ? Colors.dark.text : Colors.light.text;


  return (
    <ThemeProvider value={theme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="cadastro_escolha" options={{ headerShown: false }} />
        {/* CORREÇÃO CRÍTICA: Adiciona a rota da pasta Pacientes */}
        <Stack.Screen name="Pacientes" options={{ headerShown: false }} /> 
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
        {/* Adicionado o registro da pasta 'login' para o Logout funcionar */}
        <Stack.Screen name="login" options={{ headerShown: false }} />

        {/* Ajuste: Usa as variáveis de tema para evitar hardcode */}
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'modal',
            title: 'Modal',
            headerStyle: { backgroundColor: headerBackgroundColor },
            headerTintColor: headerTintColor,
          }}
        />
      </Stack>

      {/* Controla a cor da barra de status (ícones e texto) */}
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
