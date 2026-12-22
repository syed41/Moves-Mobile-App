import React from 'react';
import { ImageBackground, ImageSourcePropType, Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radii } from '../theme';
import { Button } from './Button';
import { Pill } from './Pill';
import { ProgressBar } from './Progress';
import { Text } from './Text';

/** White reading card. */
export function Card({ title, body, children, style }: { title?: string; body?: string; children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.light, style]}>
      {title ? <Text variant="rowTitle">{title}</Text> : null}
      {body ? <Text variant="caption" color={colors.ink55} style={{ marginTop: 2 }}>{body}</Text> : null}
      {children}
    </View>
  );
}

type HeroProps = {
  eyebrow: string;
  value: string;
  unit?: string;
  caption?: string;
  badge?: string;
  progress?: number;
  actionLabel?: string;
  onAction?: () => void;
};

/** Dark hero card carrying the live wear timer. */
export function HeroCard({ eyebrow, value, unit, caption, badge, progress, actionLabel, onAction }: HeroProps) {
  return (
    <View style={styles.hero}>
      <View style={styles.row}>
        <Text variant="badge" color={colors.onDark70}>{eyebrow}</Text>
        {badge ? <Pill label={badge} tone="red" /> : null}
      </View>
      <Text variant="display" color={colors.white} style={{ marginTop: 10, marginBottom: 6 }}>
        {value}
        {unit ? <Text variant="heading" color={colors.onDark70}>{unit}</Text> : null}
      </Text>
      {caption ? <Text variant="caption" color={colors.onDark70}>{caption}</Text> : null}
      {progress !== undefined ? <View style={{ marginTop: 16 }}><ProgressBar value={progress} thin onDark /></View> : null}
      {actionLabel ? <Button title={actionLabel} variant="light" small style={{ marginTop: 18, alignSelf: 'stretch' }} onPress={onAction} /> : null}
    </View>
  );
}

type FeatureProps = { title: string; subtitle?: string; badge?: string; image?: ImageSourcePropType };

/** Dark card with a picture header (plan, treatment). */
export function FeatureCard({ title, subtitle, badge, image }: FeatureProps) {
  return (
    <View style={styles.feature}>
      <ImageBackground source={image} style={styles.featureImg}>
        {badge ? <View style={styles.featureBadge}><Pill label={badge} tone="white" /></View> : null}
      </ImageBackground>
      <View style={{ padding: 20, paddingTop: 18 }}>
        <Text variant="heading" color={colors.white} style={{ fontSize: 28, lineHeight: 34 }}>{title}</Text>
        {subtitle ? <Text variant="caption" color={colors.onDark70} style={{ marginTop: 4 }}>{subtitle}</Text> : null}
      </View>
    </View>
  );
}

/** Quick-action tile, two to a row. */
export function Tile({ title, subtitle, icon, onPress }: { title: string; subtitle?: string; icon?: React.ReactNode; onPress?: () => void }) {
  return (
    <Pressable style={styles.tile} accessibilityRole={onPress ? 'button' : undefined} onPress={onPress}>
      <View style={styles.tileIco}>{icon}</View>
      <View>
        <Text variant="rowTitle" color={colors.white}>{title}</Text>
        {subtitle ? <Text variant="badge" color={colors.onDark70} style={{ fontFamily: 'PublicSans_400Regular' }}>{subtitle}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  light: { backgroundColor: colors.white, borderRadius: radii.lg, padding: 18 },
  hero: { backgroundColor: colors.ink2, borderRadius: 26, padding: 22 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  feature: { backgroundColor: colors.ink, borderRadius: radii.xl, overflow: 'hidden' },
  featureImg: { height: 150, backgroundColor: '#8F8579' },
  featureBadge: { position: 'absolute', top: 14, right: 16 },
  tile: { flex: 1, height: 126, backgroundColor: colors.ink3, borderRadius: radii.xl, padding: 18, justifyContent: 'space-between' },
  tileIco: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.onDark12, alignItems: 'center', justifyContent: 'center' },
});
