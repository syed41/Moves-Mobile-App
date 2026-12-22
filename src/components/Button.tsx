import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { colors, radii } from '../theme';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'light' | 'secondary' | 'danger' | 'text';

const bg: Record<ButtonVariant, string> = {
  primary: colors.ink,
  light: colors.white,
  secondary: colors.ink07,
  danger: colors.red,
  text: 'transparent',
};
const fg: Record<ButtonVariant, string> = {
  primary: colors.white,
  light: colors.ink,
  secondary: colors.ink,
  danger: colors.white,
  text: colors.ink,
};

type Props = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  small?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, onPress, variant = 'primary', small, disabled, loading, style }: Props) {
  const isText = variant === 'text';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small ? styles.small : isText ? styles.textH : null,
        { backgroundColor: bg[variant] },
        disabled && { opacity: 0.35 },
        pressed && { transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg[variant]} />
      ) : (
        <Text variant="button" color={fg[variant]} style={(small || isText) && { fontSize: 15 }}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 54, borderRadius: radii.pill, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22 },
  small: { height: 44, alignSelf: 'flex-start' },
  textH: { height: 44 },
});
