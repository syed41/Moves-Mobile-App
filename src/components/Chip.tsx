import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Text } from './Text';

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: !!selected }} onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? colors.ink : colors.ink07 }]}>
      <Text variant="caption" color={selected ? colors.white : colors.ink} style={{ fontFamily: 'PublicSans_500Medium' }}>{label}</Text>
    </Pressable>
  );
}

export function ChipGroup({ children }: { children: React.ReactNode }) {
  return <View style={styles.group}>{children}</View>;
}

const styles = StyleSheet.create({
  chip: { height: 31, paddingHorizontal: 14, borderRadius: radii.pill, justifyContent: 'center' },
  group: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
