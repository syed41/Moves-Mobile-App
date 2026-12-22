import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

type BarProps = { value: number; thin?: boolean; onDark?: boolean };

/** value is 0 to 1 */
export function ProgressBar({ value, thin, onDark }: BarProps) {
  const h = thin ? 4 : 6;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={{ height: h, borderRadius: h / 2, overflow: 'hidden', backgroundColor: onDark ? colors.onDark15 : colors.ink15 }}
    >
      <View style={{ height: h, width: `${Math.max(0, Math.min(1, value)) * 100}%`, backgroundColor: colors.red, borderRadius: h / 2 }} />
    </View>
  );
}

export function StepBar({ total, current }: { total: number; current: number }) {
  return (
    <View style={styles.steps}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={[styles.step, { backgroundColor: i < current ? colors.ink : colors.ink15 }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  steps: { flexDirection: 'row', gap: 6 },
  step: { width: 28, height: 4, borderRadius: 2 },
});
