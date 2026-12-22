import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Text } from './Text';

type Props = { tabs: string[]; active: number; onChange?: (i: number) => void };

/** Floating pill tab bar. Position it absolutely above the home indicator. */
export function TabBar({ tabs, active, onChange }: Props) {
  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {tabs.map((t, i) => (
        <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: i === active }} onPress={() => onChange?.(i)}
          style={[styles.tab, i === active && { backgroundColor: colors.ink }]}>
          <Text variant="badge" color={i === active ? colors.white : colors.ink55} style={{ fontSize: 12.5 }}>{t}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 56, padding: 6, borderRadius: radii.pill, backgroundColor: colors.white, flexDirection: 'row' },
  tab: { flex: 1, height: 44, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center' },
});
