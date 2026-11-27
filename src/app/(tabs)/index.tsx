import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Action, colors, Copy, Empty, Heading, Icon, openRecipe, Page, RecipeRow, styles } from '../../components/ui';
import { cuisines, featuredRecipe, getRecipe, recipes, searchRecipes } from '../../recipes/catalog';
import { recipeImages } from '../../recipes/images';
import { useKitchen } from '../../state/kitchen';

export default function Home() {
  const [query, setQuery] = useState('');
  const { data } = useKitchen();
  const current = data.session ? getRecipe(data.session.recipeId) : undefined;
  const searching = Boolean(query.trim());
  const results = searching ? searchRecipes(query) : [];

  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
    <Page>
      <View style={home.brand}>
        <View style={home.brandIcon}><Icon name="chef-hat" color={colors.white} size={23} /></View>
        <Copy style={home.wordmark}>How to Cook</Copy>
      </View>
      <Copy accessibilityRole="header" style={home.title}>ဒီနေ့ ဘာချက်မလဲ</Copy>
      <View style={home.search}>
        <Icon name="magnify" color={colors.muted} />
        <TextInput accessibilityLabel="ဟင်းနာမည်ရှာရန်" placeholder="ဟင်းနာမည် ရှာပါ" placeholderTextColor={colors.muted}
          autoCorrect={false} returnKeyType="search" value={query} onChangeText={setQuery} style={home.input} />
        {!!query && <Pressable accessibilityRole="button" accessibilityLabel="ရှာဖွေစာ ရှင်းရန်" onPress={() => setQuery('')} style={home.clear}>
          <Icon name="close" color={colors.muted} size={19} />
        </Pressable>}
      </View>
      {searching ? <>
        <Heading>ရှာဖွေမှုရလဒ်</Heading>
        {results.length ? results.map((recipe) => <RecipeRow key={recipe.id} recipe={recipe} />)
          : <Empty icon="magnify" text="ဟင်းမတွေ့ပါ။ အခြားနာမည်နဲ့ ရှာကြည့်ပါ။" />}
      </> : <>
        {current && <Action secondary icon="play-circle-outline" label={`${current.title} ဆက်ချက်မယ်`}
          onPress={() => router.push({ pathname: '/cook/[id]', params: { id: current.id } })} />}
        <Pressable accessibilityRole="button" accessibilityLabel={`${featuredRecipe.title} ချက်နည်းကြည့်ရန်`}
          onPress={() => openRecipe(featuredRecipe.id)} style={({ pressed }) => [home.hero, pressed && styles.pressed]}>
          <Image accessible={false} source={recipeImages[featuredRecipe.id]} style={home.heroImage} />
          <View style={home.featured}><Copy style={home.featuredText}>အကြံပြုဟင်း</Copy></View>
          <View style={home.heroBody}>
            <View style={{ flex: 1 }}>
              <Copy style={home.heroTitle}>{featuredRecipe.title}</Copy>
              <Copy style={home.heroTime}>ကိုရီးယား · {featuredRecipe.prep + featuredRecipe.cook} မိနစ်</Copy>
            </View>
            <View style={home.heroArrow}><Icon name="arrow-right" color={colors.redDark} /></View>
          </View>
        </Pressable>
        <Heading>ဟင်းအမျိုးအစား</Heading>
        <View style={home.categories}>
          {cuisines.map((cuisine) => <Pressable key={cuisine.id} accessibilityRole="button" accessibilityLabel={cuisine.title}
            onPress={() => router.push({ pathname: '/cuisine/[id]', params: { id: cuisine.id } })}
            style={({ pressed }) => [home.category, { backgroundColor: cuisine.tint }, pressed && styles.pressed]}>
            <Icon name={cuisine.icon} color={cuisine.ink} size={25} />
            <Copy style={[home.categoryLabel, { color: cuisine.ink }]}>{cuisine.title}</Copy>
          </Pressable>)}
        </View>
        <Heading>ဟင်းချက်နည်းများ</Heading>
        {recipes.map((recipe) => <RecipeRow key={recipe.id} recipe={recipe} />)}
      </>}
    </Page>
  </SafeAreaView>;
}

const home = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.red, alignItems: 'center', justifyContent: 'center' },
  wordmark: { fontSize: 22, lineHeight: 29, fontWeight: '700', fontFamily: 'serif' },
  title: { fontSize: 32, lineHeight: 49, fontWeight: '800', marginTop: 2 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingLeft: 14, borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white },
  input: { flex: 1, minHeight: 50, fontSize: 15, color: colors.ink, paddingVertical: 8, paddingRight: 10 },
  clear: { minHeight: 48, minWidth: 48, justifyContent: 'center', alignItems: 'center' },
  hero: { borderRadius: 23, overflow: 'hidden', backgroundColor: colors.redDark },
  heroImage: { width: '100%', height: 180, backgroundColor: colors.paleRed },
  featured: { position: 'absolute', top: 12, left: 12, paddingHorizontal: 10, paddingVertical: 2, backgroundColor: colors.paper, borderRadius: 10 },
  featuredText: { color: colors.redDark, fontSize: 12, fontWeight: '700' },
  heroBody: { paddingHorizontal: 15, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 10 },
  heroTitle: { color: colors.white, fontWeight: '800', fontSize: 20, lineHeight: 32 },
  heroTime: { color: '#FFF0DD', fontSize: 13, lineHeight: 21 },
  heroArrow: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' },
  categories: { flexDirection: 'row', gap: 9 },
  category: { flex: 1, minHeight: 76, borderRadius: 16, alignItems: 'center', justifyContent: 'center', gap: 3, padding: 5 },
  categoryLabel: { fontWeight: '700', fontSize: 13, textAlign: 'center' },
});
