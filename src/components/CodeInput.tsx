import React, { useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, fonts, radii } from '../theme';
import { Text } from './Text';

type Props = { value: string; onChange: (v: string) => void; length?: number; error?: boolean; autoFocus?: boolean };

/** Boxed one-character-per-cell code entry (clinic code). A hidden TextInput does the typing. */
export function CodeInput({ value, onChange, length = 6, error, autoFocus }: Props) {
  const ref = useRef<React.ComponentRef<typeof TextInput>>(null);
  return (
    <Pressable onPress={() => ref.current?.focus()} accessibilityLabel="Code input">
      <View style={styles.row}>
        {Array.from({ length }, (_, i) => {
          const active = i === value.length;
          return (
            <View key={i} style={[styles.cell, error && styles.err]}>
              {value[i] ? <Text variant="heading" style={{ fontSize: 28 }}>{value[i]}</Text> : active ? <View style={styles.caret} /> : null}
            </View>
          );
        })}
      </View>
      <TextInput
        ref={ref}
        value={value}
        onChangeText={(t) => onChange(t.toUpperCase().slice(0, length))}
        autoFocus={autoFocus}
        autoCapitalize="characters"
        maxLength={length}
        style={styles.hidden}
      />
    </Pressable>
  );
}

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

/** Optional on-screen number pad that matches the prototype's keyboard. */
export function Keypad({ onKey }: { onKey: (k: string) => void }) {
  return (
    <View style={styles.pad}>
      {keys.map((k, i) => (
        <Pressable key={i} disabled={!k} onPress={() => onKey(k)} style={[styles.key, !k && { backgroundColor: 'transparent' }]}>
          <Text style={{ fontFamily: fonts.regular, fontSize: 22 }}>{k}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  cell: { flex: 1, maxWidth: 50, height: 62, borderRadius: radii.md, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  err: { borderWidth: 2, borderColor: colors.red },
  caret: { width: 2, height: 28, backgroundColor: colors.red },
  hidden: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  pad: { backgroundColor: colors.key, padding: 6, borderRadius: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  key: { width: '32%', flexGrow: 1, height: 46, borderRadius: radii.xs, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
});
