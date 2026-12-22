import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import { Text } from './Text';

type Props = { visible: boolean; onClose: () => void; title?: string; children: React.ReactNode };

export function BottomSheet({ visible, onClose, title, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Dismiss" />
      <View style={styles.sheet}>
        <View style={styles.grab} />
        {title ? <Text variant="heading" style={{ marginBottom: 12 }}>{title}</Text> : null}
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: 'rgba(10,23,33,0.45)' },
  sheet: { backgroundColor: colors.sand, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingTop: 12, paddingBottom: 36 },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: colors.ink15, alignSelf: 'center', marginBottom: 18 },
});
