import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { SwipeRow } from '@/components/swipe-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { initialPlants, type Plant } from '@/data/plants';
import { useTheme } from '@/hooks/use-theme';

export default function PlantsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [query, setQuery] = useState('');
  const shown = plants.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  function water(id: string) {
    setPlants((all) => all.map((p) => (p.id === id ? { ...p, status: 'ok', nextWater: 'In 7 days' } : p)));
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">My plants</ThemedText>
        <Pressable
          onPress={() => router.push('/settings')}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Settings"
          style={styles.more}>
          <ThemedText>⋯</ThemedText>
        </Pressable>
      </View>
      <ThemedText type="small" themeColor="textSecondary" style={styles.sub}>
        {shown.length} plants · swipe left to remove
      </ThemedText>

      <TextInput
        placeholder="Search plants"
        placeholderTextColor={theme.textSecondary}
        value={query}
        onChangeText={setQuery}
        style={[styles.search, { backgroundColor: theme.backgroundElement, borderColor: theme.border, color: theme.text }]}
      />

      <FlatList
        data={shown}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <SwipeRow onDelete={() => setPlants((all) => all.filter((p) => p.id !== item.id))}>
            <Pressable onPress={() => router.push(`/plant/${item.id}`)} style={styles.row}>
              <View style={[styles.dot, { backgroundColor: theme[item.status] }]} />
              <View style={styles.rowText}>
                <ThemedText>{item.name}</ThemedText>
                <ThemedText type="caption" themeColor="textSecondary">
                  {item.room} · water {item.nextWater.toLowerCase()}
                </ThemedText>
              </View>
              <Pressable onPress={() => water(item.id)} style={styles.water}>
                <ThemedText themeColor="tint">💧</ThemedText>
              </Pressable>
            </Pressable>
          </SwipeRow>
        )}
      />

      <View style={styles.footer}>
        <Pressable style={[styles.add, { backgroundColor: theme.tint }]} onPress={() => router.push('/add')}>
          <ThemedText themeColor="onTint" style={styles.addLabel}>
            Add plant
          </ThemedText>
        </Pressable>
        <Pressable disabled style={[styles.add, { backgroundColor: theme.disabled }]}>
          <ThemedText themeColor="onDisabled" style={styles.addLabel}>
            Water all
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: Spacing.three },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 0 },
  more: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  sub: { marginBottom: Spacing.three },
  search: { height: 44, borderWidth: 1, borderRadius: 12, paddingHorizontal: Spacing.three, marginBottom: Spacing.two },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: Spacing.three, gap: Spacing.three },
  dot: { width: 10, height: 10, borderRadius: 5 },
  rowText: { flex: 1 },
  water: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center' },
  footer: { flexDirection: 'row', gap: Spacing.two, paddingVertical: Spacing.three },
  add: { flex: 1, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  addLabel: { fontWeight: 600 },
});
