import React from 'react';
import { View } from 'react-native';
import { colors } from '../theme';
import { IconButton } from './IconButton';
import { Text } from './Text';

type Props = { title: string; subtitle?: string; onBack?: () => void; right?: React.ReactNode };

export function ScreenHeader({ title, subtitle, onBack, right }: Props) {
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 40 }}>
        {onBack ? <IconButton onPress={onBack} /> : <View />}
        {right}
      </View>
      <Text variant="title">{title}</Text>
      {subtitle ? <Text variant="caption" color={colors.ink55}>{subtitle}</Text> : null}
    </View>
  );
}
