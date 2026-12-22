import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radii } from '../theme';
import { Dot } from './Pill';
import { Text } from './Text';

export function ChatBubble({ text, from }: { text: string; from: 'them' | 'me' }) {
  const me = from === 'me';
  return (
    <View style={[styles.bubble, me ? styles.me : styles.them]}>
      <Text variant="body" color={me ? colors.white : colors.ink} style={{ fontSize: 14, lineHeight: 20 }}>{text}</Text>
    </View>
  );
}

/** Soft grey info strip. Pass `alert` for the red dot variant. */
export function Notice({ text, alert }: { text: string; alert?: boolean }) {
  return (
    <View style={[styles.notice, alert && { backgroundColor: 'rgba(237,59,69,0.1)' }]}>
      {alert ? <View style={{ marginTop: 5 }}><Dot /></View> : null}
      <Text variant="caption" color={alert ? colors.ink : colors.ink72} style={{ flex: 1 }}>{text}</Text>
    </View>
  );
}

export function Avatar({ initials, size = 40 }: { initials: string; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#B9A590', alignItems: 'center', justifyContent: 'center' }}>
      <Text variant="label" color={colors.white} style={{ fontFamily: 'Questrial_400Regular' }}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '80%', padding: 14, borderRadius: radii.lg },
  them: { backgroundColor: colors.white, alignSelf: 'flex-start', borderBottomLeftRadius: 6 },
  me: { backgroundColor: colors.ink, alignSelf: 'flex-end', borderBottomRightRadius: 6 },
  notice: { flexDirection: 'row', gap: 10, backgroundColor: colors.ink05, borderRadius: radii.sm, padding: 14 },
});
