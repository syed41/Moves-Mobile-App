import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Text } from './Text';

/** Rounded white container for ListRow children. */
export function List({ children }: { children: React.ReactNode }) {
  const items = React.Children.toArray(children);
  return (
    <View style={styles.list}>
      {items.map((c, i) => (
        <View key={i} style={i < items.length - 1 && styles.divider}>{c}</View>
      ))}
    </View>
  );
}

type RowProps = { title: string; subtitle?: string; value?: string; onPress?: () => void };

export function ListRow({ title, subtitle, value, onPress }: RowProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text variant="rowTitle">{title}</Text>
        {subtitle ? <Text variant="caption" color={colors.ink55}>{subtitle}</Text> : null}
      </View>
      {value ? <Text variant="caption" color={colors.ink60} style={{ fontFamily: 'PublicSans_500Medium', fontSize: 14 }}>{value}</Text> : null}
      <View style={styles.chev} />
    </Pressable>
  );
}

/** Label and value field used on Personal details. */
export function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.field}>
      <Text variant="caption" color={colors.ink55}>{label}</Text>
      <Text variant="label">{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.white, borderRadius: radii.lg, paddingHorizontal: 18 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.ink15 },
  row: { minHeight: 69, flexDirection: 'row', alignItems: 'center', gap: 12 },
  chev: { width: 8, height: 8, borderRightWidth: 2, borderTopWidth: 2, borderColor: colors.ink45, transform: [{ rotate: '45deg' }], marginRight: 4 },
  field: { backgroundColor: colors.white, borderRadius: radii.md, height: 52, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
