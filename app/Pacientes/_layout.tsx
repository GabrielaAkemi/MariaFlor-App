import { Stack } from 'expo-router';
import React from 'react';

// Este layout define a navegação dentro da área de pacientes.
// Ele garante que todas as rotas (perfil, produtos, etc.) dentro da pasta
// 'Pacientes' sejam reconhecidas corretamente pelo Expo Router.
export default function PacientesLayout() {
  return (
    <Stack>
      {/*
        O header é ocultado aqui porque o seu componente Sidebar já
        possui o botão de menu, e a página Perfil tem seu próprio título.
        Se você precisar de headers específicos para outras páginas,
        você pode adicioná-los aqui ou nos arquivos individuais.
      */}
      <Stack.Screen name="perfil" options={{ headerShown: false }} />
      <Stack.Screen name="produtos" options={{ headerShown: false }} />
      <Stack.Screen name="porquecannabis" options={{ headerShown: false }} />
      <Stack.Screen name="patologias" options={{ headerShown: false }} />
      <Stack.Screen name="pets" options={{ headerShown: false }} />
      <Stack.Screen name="associacao" options={{ headerShown: false }} />
      <Stack.Screen name="valores" options={{ headerShown: false }} />
      <Stack.Screen name="historia" options={{ headerShown: false }} />

      {/* Atenção: Se você adicionar um arquivo 'index.tsx' na pasta Pacientes, 
        certifique-se de registrá-lo aqui também. 
      */}
    </Stack>
  );
}
