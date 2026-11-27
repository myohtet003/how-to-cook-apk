import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Action, BackBar, colors, Copy, Empty, Icon, Page, styles } from '../../components/ui';
import { getRecipe } from '../../recipes/catalog';
import { useKitchen } from '../../state/kitchen';

const cream = '#FFF1DA';
const soft = '#DBC6B2';

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function CookScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = getRecipe(id);
  const { data, update } = useKitchen();
  const [now, setNow] = useState(Date.now);
  const [finished, setFinished] = useState(false);
  const session = data.session?.recipeId === id ? data.session : null;
  const endsAt = session?.timer?.endsAt;

  useEffect(() => {
    if (!endsAt) return;
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(() => {
      tick();
      if (Date.now() >= endsAt) clearInterval(interval);
    }, 250);
    const appState = AppState.addEventListener('change', tick);
    return () => { clearInterval(interval); appState.remove(); };
  }, [endsAt]);

  if (!recipe || (!session && !finished)) return <SafeAreaView style={styles.page}><Page>
    <BackBar label="ချက်ပြုတ်ရန်" /><Empty icon="chef-hat" text="ဟင်းအသေးစိတ်မှာ စချက်မယ်ကို နှိပ်ပါ။" />
  </Page></SafeAreaView>;

  const index = Math.min(Math.max(0, session?.stepIndex ?? 0), recipe.steps.length - 1);
  const step = recipe.steps[index];
  const last = index === recipe.steps.length - 1;
  const remaining = endsAt === undefined ? undefined : Math.max(0, Math.ceil((endsAt - now) / 1000));
  const timerStep = recipe.steps.find((item) => item.id === session?.timer?.stepId);

  function move(direction: -1 | 1) {
    update((current) => current.session?.recipeId === id
      ? { ...current, session: { ...current.session, stepIndex: index + direction } } : current);
  }

  function startTimer() {
    if (!step.seconds) return;
    // Read the wall clock when Action is pressed so the timer can survive a restart.
    // eslint-disable-next-line react-hooks/purity
    const started = Date.now();
    const endsAt = started + step.seconds * 1000;
    setNow(started);
    update((current) => current.session?.recipeId === id
      ? { ...current, session: { ...current.session, timer: { stepId: step.id, endsAt } } } : current);
  }

  return <SafeAreaView style={cook.root}>
    <StatusBar style="light" />
    <ScrollView style={{ flex: 1 }} contentContainerStyle={cook.body}>
      <View style={cook.top}>
        <Pressable accessibilityRole="button" accessibilityLabel="နောက်သို့" style={cook.back}
          onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
          <Icon name="arrow-left" color={cream} />
        </Pressable>
        <Copy style={cook.recipeTitle}>{recipe.title}</Copy>
      </View>
      {finished ? <View style={cook.card}>
        <Icon name="check-circle-outline" color="#EFB492" size={36} />
        <Copy accessibilityRole="header" style={cook.title}>ချက်ပြီးပါပြီ</Copy>
        <Copy style={cook.instruction}>{recipe.title} အဆင်သင့်ဖြစ်ပါပြီ။</Copy>
      </View> : <>
        <Copy style={cook.step}>အဆင့် {index + 1} / {recipe.steps.length}</Copy>
        <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: recipe.steps.length, now: index + 1 }} style={cook.progress}>
          {recipe.steps.map((item, i) => <View key={item.id} style={[cook.segment, i <= index && cook.segmentActive]} />)}
        </View>
        <View style={cook.card}>
          <Copy accessibilityRole="header" style={cook.title}>{step.title}</Copy>
          <Copy style={cook.instruction}>{step.instruction}</Copy>
          {step.heat && <View style={cook.heat}><Icon name="fire" color="#EFB492" /><Copy style={cook.step}>{step.heat}</Copy></View>}
        </View>
        {(remaining !== undefined || step.seconds) && <View style={cook.timer}>
          <Icon name="timer-outline" color={colors.redDark} size={26} />
          {remaining !== undefined && <View style={cook.timerCopy}>
            <Copy style={cook.timerTitle}>{timerStep?.title}</Copy>
            {remaining === 0 ? <Copy accessibilityLiveRegion="polite" style={cook.timerTitle}>အချိန်ပြည့်ပြီ</Copy>
              : <Copy style={cook.timerValue}>{clock(remaining)}</Copy>}
          </View>}
          {remaining === undefined && <View style={cook.timerCopy}><Copy style={cook.timerTitle}>{clock(step.seconds ?? 0)}</Copy></View>}
          {remaining !== undefined && remaining > 0 ? <Action secondary label="ရပ်မယ်" onPress={() => update((current) => current.session?.recipeId === id
            ? { ...current, session: { recipeId: id, stepIndex: current.session.stepIndex } } : current)} />
            : step.seconds ? <Action secondary label="Timer စမယ်" onPress={startTimer} /> : null}
        </View>}
      </>}
    </ScrollView>
    {finished ? <View style={cook.footer}><View style={{ flex: 1 }}><Action label="ပင်မသို့" onPress={() => router.dismissTo('/')} /></View></View>
      : <View style={cook.footer}>
        <View style={{ flex: 1 }}><Action label="နောက်သို့" secondary disabled={index === 0} onPress={() => move(-1)} /></View>
        <View style={{ flex: 1.25 }}><Action label={last ? 'ပြီးပါပြီ' : 'ရှေ့သို့'} icon={last ? 'check' : 'arrow-right'} onPress={() => {
          if (last) {
            setFinished(true);
            update((current) => ({ ...current, session: null }));
          } else {
            move(1);
          }
        }} /></View>
      </View>}
  </SafeAreaView>;
}

const cook = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.dark },
  body: { width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 16, gap: 16 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { minHeight: 48, minWidth: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.darkCard },
  recipeTitle: { color: cream, fontWeight: '800', flexShrink: 1 },
  step: { color: soft, fontWeight: '700' },
  progress: { flexDirection: 'row', gap: 6 },
  segment: { flex: 1, height: 6, backgroundColor: '#665044', borderRadius: 4 },
  segmentActive: { backgroundColor: '#EAA483' },
  card: { backgroundColor: colors.darkCard, borderRadius: 24, padding: 20, gap: 12 },
  title: { color: cream, fontSize: 27, lineHeight: 42, fontWeight: '800' },
  instruction: { color: cream, fontSize: 19, lineHeight: 34 },
  heat: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  timer: { backgroundColor: colors.paper, borderRadius: 18, padding: 12, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 9 },
  timerCopy: { flex: 1, minWidth: 68 },
  timerTitle: { fontSize: 13, fontWeight: '700' },
  timerValue: { fontSize: 23, lineHeight: 30, fontWeight: '800', fontVariant: ['tabular-nums'] },
  footer: { width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 12, flexDirection: 'row', gap: 10 },
});
