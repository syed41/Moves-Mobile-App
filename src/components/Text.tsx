import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { colors, typeStyles, TypeVariant } from '../theme';

export type MovesTextProps = TextProps & { variant?: TypeVariant; color?: string };

export function Text({ variant = 'body', color = colors.ink, style, ...rest }: MovesTextProps) {
  return <RNText {...rest} style={[typeStyles[variant], { color }, style]} />;
}
