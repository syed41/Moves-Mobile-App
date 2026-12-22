import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PublicSans_400Regular, PublicSans_500Medium, PublicSans_600SemiBold } from '@expo-google-fonts/public-sans';
import { Questrial_400Regular } from '@expo-google-fonts/questrial';
import {
  Avatar, BottomSheet, Button, Card, ChatBubble, Chip, ChipGroup, CodeInput, Dot, Field, FeatureCard,
  HeroCard, IconButton, Keypad, List, ListRow, Notice, PhotoThumb, Pill, ProgressBar, ScreenHeader,
  StepBar, TabBar, Text, Tile, Viewfinder,
} from './src/components';
import { colors } from './src/theme';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginTop: 32, gap: 12 }}>
      <Text variant="heading">{title}</Text>
      {children}
    </View>
  );
}

/** Component gallery. Replace with the real app navigation as screens are built. */
export default function App() {
  const [loaded] = useFonts({ PublicSans_400Regular, PublicSans_500Medium, PublicSans_600SemiBold, Questrial_400Regular });
  const [code, setCode] = useState('HAR');
  const [tab, setTab] = useState(0);
  const [chip, setChip] = useState('Eating');
  const [sheet, setSheet] = useState(false);
  if (!loaded) return null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.sand }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Components" subtitle="MOVES design system" onBack={() => {}} right={<Pill label="2 new" tone="red" />} />

        <Section title="Buttons">
          <Button title="Continue" />
          <Button title="Continue · disabled" disabled />
          <Button title="Request a change" variant="secondary" />
          <Button title="Delete account" variant="danger" />
          <Button title="Not you?" variant="text" />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <IconButton /><IconButton icon="close" /><IconButton dark />
          </View>
        </Section>

        <Section title="Pills and chips">
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Pill label="Today" /><Pill label="Out · 18m" tone="red" /><Pill label="Done" tone="dim" /><Dot />
          </View>
          <ChipGroup>
            {['Eating', 'Brushing', 'Sport', 'Other'].map((c) => <Chip key={c} label={c} selected={chip === c} onPress={() => setChip(c)} />)}
          </ChipGroup>
        </Section>

        <Section title="Progress">
          <ProgressBar value={0.42} />
          <ProgressBar value={0.68} thin />
          <StepBar total={3} current={2} />
        </Section>

        <Section title="Cards">
          <HeroCard eyebrow="Aligners out" value="10" unit="h 45m" badge="18m" caption="Back in by 9:05 keeps today on target" progress={0.6} actionLabel="Aligners in" />
          <FeatureCard title="Move 10 of 24" subtitle="Treatment overview, Move by Move" badge="Today" />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Tile title="Today's wear" subtitle="18h 32m" />
            <Tile title="Check-in" subtitle="Due Friday" />
          </View>
          <Card title="Next box arrives 14 Jan" body="Included in your plan." />
        </Section>

        <Section title="Lists and fields">
          <List>
            <ListRow title="Payments" subtitle="Next payment 1 February" />
            <ListRow title="Receipts" />
            <ListRow title="Visits and deliveries" value="2" />
          </List>
          <Field label="Name" value="Sarah Ahmed" />
        </Section>

        <Section title="Clinic code">
          <CodeInput value={code} onChange={setCode} />
          <Keypad onKey={(k) => setCode((c) => (k === '⌫' ? c.slice(0, -1) : (c + k).slice(0, 6)))} />
          <CodeInput value="HARX12" onChange={() => {}} error />
          <Notice alert text="We don't recognise that clinic code. Check it with your dentist." />
        </Section>

        <Section title="Chat">
          <Notice text="Dr Hart usually replies within 1 working day." />
          <ChatBubble from="them" text="How are the new aligners feeling? Send a photo if anything looks off." />
          <ChatBubble from="me" text="A bit tight on the left, but fine." />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Avatar initials="DH" /><Text variant="rowTitle">Dr Hart</Text></View>
        </Section>

        <Section title="Photos">
          <Viewfinder hint="Sharp · good light" />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <PhotoThumb label="Front" onRetake={() => {}} />
            <PhotoThumb label="Upper" onRetake={() => {}} />
          </View>
        </Section>

        <Section title="Navigation and sheet">
          <TabBar tabs={['Home', 'Plan', 'Care', 'Profile']} active={tab} onChange={setTab} />
          <Button title="Open sheet" variant="secondary" onPress={() => setSheet(true)} />
        </Section>
      </ScrollView>

      <BottomSheet visible={sheet} onClose={() => setSheet(false)} title="Why were they out?">
        <ChipGroup>
          {['Eating', 'Brushing', 'Sport', 'Other'].map((c) => <Chip key={c} label={c} selected={chip === c} onPress={() => setChip(c)} />)}
        </ChipGroup>
        <Button title="Save" style={{ marginTop: 16 }} onPress={() => setSheet(false)} />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({ content: { padding: 20, paddingTop: 64, paddingBottom: 80 } });
