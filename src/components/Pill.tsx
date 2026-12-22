import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Text } from './Text';

export type PillTone = 'white' | 'red' | 'ghost' | 'dim' | 'photo';
const tones: Record<PillTone, { bg: string; fg: string }> = {
  white: { bg: colors.white, fg: colors.ink },
  red: { bg: colors.red, fg: colors.white },
  ghost: { bg: colors.onDark12, fg: colors.white },
  dim: { bg: colors.ink07, fg: colors.ink },
  photo: { bg: 'rgba(10,23,33,0.7)', fg: colors.white },
};

export function Pill({ label, tone = 'white' }: { label: string; tone?: PillTone }) {
  const t = tones[tone];
  return (
    <View style={[styles.pill, { backgroundColor: t.bg }]}>
      <Text variant="badge" color={t.fg}>{label}</Text>
    </View>
  );
}

export function Dot({ size = 7 }: { size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.red }} />;
}

const styles = StyleSheet.create({
  pill: { height: 26, paddingHorizontal: 12, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
});
