import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Platform, StyleSheet } from 'react-native';

export default function ExploreScreen() {
  const colorScheme = useColorScheme();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{
        light: Colors.light.background,
        dark: Colors.dark.background,
      }}
      headerImage={
        <IconSymbol
          size={200}
          color={Colors[colorScheme ?? 'light'].tint}
          name="paperplane.fill"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        {/* Ajuste: Move a definição do estilo da fonte para o StyleSheet */}
        <ThemedText type="title" style={styles.titleText}>
          Explore
        </ThemedText>
      </ThemedView>

      <Collapsible title="File-based routing">
        <ThemedText style={styles.paragraph}>
          This app has two screens:{' '}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> and{' '}
          <ThemedText type="defaultSemiBold">app/(tabs)/explore.tsx</ThemedText>
        </ThemedText>
      </Collapsible>

      <Collapsible title="Light and dark mode components">
        <ThemedText style={styles.paragraph}>
          The <ThemedText type="defaultSemiBold">useColorScheme()</ThemedText> hook lets you inspect
          the current theme.
        </ThemedText>
      </Collapsible>

      {Platform.OS === 'ios' && (
        <Collapsible title="iOS Parallax Info">
          <ThemedText style={styles.paragraph}>
            The <ThemedText type="defaultSemiBold">ParallaxScrollView</ThemedText> component provides a
            parallax effect for the header image.
          </ThemedText>
        </Collapsible>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    position: 'absolute',
    bottom: -50,
    left: -25,
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 16,
    justifyContent: 'center',
  },
  // NOVO ESTILO: Garante que o estilo da fonte seja aplicado corretamente
  titleText: {
    fontFamily: Fonts.rounded, 
  },
  paragraph: {
    marginVertical: 8,
    lineHeight: 20,
    textAlign: 'center',
  },
});