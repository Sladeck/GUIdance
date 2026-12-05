import { useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { initialPlants } from '@/data/plants';

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plant = initialPlants.find((p) => p.id === id);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.inner}>
        <ThemedText type="title">{plant?.name ?? 'Plant not found'}</ThemedText>
        {plant && <ThemedText>{plant.room}, next watering {plant.nextWater.toLowerCase()}.</ThemedText>}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { padding: Spacing.three, gap: Spacing.two },
});
