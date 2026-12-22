import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

type Props = { icon?: 'back' | 'close'; dark?: boolean; onPress?: () => void; label?: string };

/** 40pt circular button. Icons are drawn with Views so no icon library is needed. */
export function IconButton({ icon = 'back', dark, onPress, label }: Props) {
  const c = dark ? colors.white : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? (icon === 'back' ? 'Back' : 'Close')}
      onPress={onPress}
      hitSlop={4}
      style={[styles.btn, { backgroundColor: dark ? colors.ink3 : colors.white }]}
    >
      {icon === 'back' ? (
        <View style={{ width: 10, height: 10, borderLeftWidth: 2, borderBottomWidth: 2, borderColor: c, transform: [{ rotate: '45deg' }], marginLeft: 3 }} />
      ) : (
        <View style={{ width: 16, height: 16 }}>
          <View style={[styles.x, { backgroundColor: c, transform: [{ rotate: '45deg' }] }]} />
          <View style={[styles.x, { backgroundColor: c, transform: [{ rotate: '-45deg' }] }]} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  x: { position: 'absolute', left: 0, top: 7, width: 16, height: 2, borderRadius: 1 },
});
