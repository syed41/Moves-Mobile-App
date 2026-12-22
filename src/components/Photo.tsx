import React from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Pill } from './Pill';

type Props = { source?: ImageSourcePropType; label?: string; onRetake?: () => void; height?: number };

/** Check-in photo thumbnail with a label pill and a retake action. */
export function PhotoThumb({ source, label, onRetake, height = 150 }: Props) {
  return (
    <View style={[styles.box, { height }]}>
      {source ? <Image source={source} style={StyleSheet.absoluteFill} resizeMode="cover" /> : null}
      <View style={[StyleSheet.absoluteFill, styles.shade]} />
      {label ? <View style={styles.tl}><Pill label={label} tone="white" /></View> : null}
      {onRetake ? <Pressable style={styles.bl} onPress={onRetake}><Pill label="Retake" tone="photo" /></Pressable> : null}
    </View>
  );
}

/** Camera viewfinder with the dashed smile guide. */
export function Viewfinder({ hint, children }: { hint?: string; children?: React.ReactNode }) {
  return (
    <View style={styles.finder}>
      <View style={styles.guide} />
      {hint ? <View style={styles.tl}><Pill label={hint} tone="white" /></View> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: '#948A7F' },
  shade: { backgroundColor: 'rgba(10,23,33,0.18)' },
  tl: { position: 'absolute', left: 12, top: 12 },
  bl: { position: 'absolute', left: 12, bottom: 12 },
  finder: { height: 200, borderRadius: 22, backgroundColor: '#6F665D', alignItems: 'center', justifyContent: 'center' },
  guide: { width: 190, height: 110, borderRadius: 60, borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.9)' },
});
