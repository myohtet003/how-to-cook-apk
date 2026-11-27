import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Action, BackBar, colors, Copy, Empty, Heading, Icon, Page, styles } from '../../components/ui';
import { getCuisine, getRecipe } from '../../recipes/catalog';
import { recipeImages } from '../../recipes/images';
import { useKitchen } from '../../state/kitchen';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recipe = getRecipe(id);
  const { data, update } = useKitchen();

  if (!recipe) return <SafeAreaView style={styles.page}><Page>
    <BackBar label="ဟင်းချက်နည်း" /><Empty icon="book-open-outline" text="ဒီဟင်းချက်နည်းကို မတွေ့ပါ။" />
  </Page></SafeAreaView>;

  const saved = data.saved.includes(id);
  const checks = data.checks[id] ?? [];
  const isCurrent = data.session?.recipeId === id;

  function startCooking() {
    const proceed = () => {
      update((current) => current.session?.recipeId === id ? current : { ...current, session: { recipeId: id, stepIndex: 0 } });
      router.push({ pathname: '/cook/[id]', params: { id } });
    };
    if (data.session && !isCurrent) {
      Alert.alert('ဟင်းအသစ် စချက်မလား', 'လက်ရှိချက်နေတဲ့ အဆင့်နဲ့ timer ကို အစားထိုးပါမယ်။', [
        { text: 'မစသေးပါ', style: 'cancel' }, { text: 'စချက်မယ်', onPress: proceed },
      ]);
    } else {
      proceed();
    }
  }

  return <SafeAreaView style={styles.page}>
    <Page>
      <View style={detail.bar}>
        <BackBar label="ဟင်းချက်နည်း" />
        <Pressable accessibilityRole="togglebutton" accessibilityLabel={saved ? 'သိမ်းထားသောစာရင်းမှ ဖယ်ရန်' : 'ဟင်းကို သိမ်းရန်'}
          accessibilityState={{ checked: saved }} style={[styles.iconButton, saved && { backgroundColor: colors.paleRed }]}
          onPress={() => update((current) => ({ ...current, saved: current.saved.includes(id) ? current.saved.filter((item) => item !== id) : [...current.saved, id] }))}>
          <Icon name={saved ? 'bookmark' : 'bookmark-outline'} color={colors.redDark} />
        </Pressable>
      </View>
      <Image accessible={false} source={recipeImages[id]} style={detail.photo} />
      <Copy style={detail.category}>{getCuisine(recipe.cuisineId)?.title}</Copy>
      <Heading>{recipe.title}</Heading>
      <Copy style={styles.muted}>{recipe.description}</Copy>
      <View style={detail.stats}>
        <Copy style={detail.stat}>လူ {recipe.servings} ယောက်စာ</Copy>
        <Copy style={detail.stat}>ပြင်ဆင် {recipe.prep} မိနစ်</Copy>
        <Copy style={detail.stat}>ချက်ပြုတ် {recipe.cook} မိနစ်</Copy>
      </View>
      <Heading>ပါဝင်ပစ္စည်းများ</Heading>
      <Copy style={styles.muted}>{checks.length} / {recipe.ingredients.length} ပြင်ဆင်ပြီး</Copy>
      {recipe.ingredients.map((ingredient) => {
        const checked = checks.includes(ingredient.id);
        return <Pressable key={ingredient.id} accessibilityRole="checkbox" accessibilityState={{ checked }}
          accessibilityLabel={`${ingredient.name}၊ ${ingredient.amount}`} style={[detail.ingredient, checked && detail.checked]}
          onPress={() => update((current) => {
            const items = current.checks[id] ?? [];
            const next = items.includes(ingredient.id) ? items.filter((item) => item !== ingredient.id) : [...items, ingredient.id];
            return { ...current, checks: { ...current.checks, [id]: next } };
          })}>
          <Icon name={checked ? 'checkbox-marked' : 'checkbox-blank-outline'} color={colors.olive} />
          <Copy style={{ flex: 1 }}>{ingredient.name}</Copy>
          <Copy style={detail.amount}>{ingredient.amount}</Copy>
        </Pressable>;
      })}
    </Page>
    <View style={detail.footer}>
      <Action icon="chef-hat" label={isCurrent ? 'ဆက်ချက်မယ်' : 'စချက်မယ်'} onPress={startCooking} />
    </View>
  </SafeAreaView>;
}

const detail = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  photo: { width: '100%', height: 200, borderRadius: 24, backgroundColor: colors.paleRed },
  category: { alignSelf: 'flex-start', backgroundColor: colors.paleGreen, color: colors.olive, fontWeight: '700', paddingHorizontal: 10, borderRadius: 8 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  stat: { fontSize: 13, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9, color: colors.muted, backgroundColor: colors.paleRed },
  ingredient: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, padding: 10, borderWidth: 1, borderColor: colors.line, borderRadius: 12, backgroundColor: colors.white },
  checked: { backgroundColor: colors.paleGreen },
  amount: { maxWidth: '43%', textAlign: 'right', color: colors.olive, fontWeight: '700', fontSize: 13 },
  footer: { width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 },
});
