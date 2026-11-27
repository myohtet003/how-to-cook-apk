import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type TextProps } from 'react-native';
import { recipeImages } from '../recipes/images';
import { getCuisine, type Recipe } from '../recipes/catalog';

export const colors = {
  paper: '#FBF5EB', white: '#FFFDF8', ink: '#2C2119', muted: '#69594B',
  line: '#E9DCCD', red: '#A5412C', redDark: '#84341F', olive: '#365640',
  paleRed: '#F5E2D7', paleGreen: '#E5ECDF', dark: '#241D17', darkCard: '#33271F',
};

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export function Icon({ name, color = colors.ink, size = 22 }: { name: IconName; color?: string; size?: number }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} accessible={false} aria-hidden />;
}

export function Copy({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.copy, style]} />;
}

export function Page({ children }: { children: ReactNode }) {
  return <ScrollView keyboardShouldPersistTaps="handled" style={styles.page} contentContainerStyle={styles.content}>{children}</ScrollView>;
}

export function Heading({ children }: { children: ReactNode }) {
  return <Copy accessibilityRole="header" style={styles.heading}>{children}</Copy>;
}

export function Action({ label, onPress, icon, secondary, disabled }: {
  label: string; onPress: () => void; icon?: IconName; secondary?: boolean; disabled?: boolean;
}) {
  const color = secondary ? colors.redDark : colors.white;
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress}
    accessibilityState={{ disabled }} style={({ pressed }) => [styles.action, secondary && styles.secondary, (pressed || disabled) && styles.pressed]}>
    {icon && <Icon name={icon} color={color} size={21} />}
    <Copy style={[styles.actionText, { color }]}>{label}</Copy>
  </Pressable>;
}

export function BackBar({ label }: { label: string }) {
  return <View style={styles.bar}>
    <Pressable accessibilityRole="button" accessibilityLabel="နောက်သို့" onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <Icon name="arrow-left" />
    </Pressable>
    <Copy style={styles.barLabel}>{label}</Copy>
  </View>;
}

export function RecipeRow({ recipe }: { recipe: Recipe }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={recipe.title} onPress={() => openRecipe(recipe.id)}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
    <Image accessible={false} source={recipeImages[recipe.id]} style={styles.thumbnail} />
    <View style={styles.rowCopy}>
      <Copy style={styles.rowTitle}>{recipe.title}</Copy>
      <Copy style={styles.muted}>{getCuisine(recipe.cuisineId)?.title} · {recipe.prep + recipe.cook} မိနစ်</Copy>
    </View>
    <Icon name="chevron-right" color={colors.muted} />
  </Pressable>;
}

export function Empty({ text, icon }: { text: string; icon: IconName }) {
  return <View style={styles.empty}><Icon name={icon} color={colors.olive} size={30} /><Copy style={styles.emptyText}>{text}</Copy></View>;
}

export function openRecipe(id: string) {
  router.push({ pathname: '/recipe/[id]', params: { id } });
}

export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28, gap: 14 },
  copy: { fontSize: 15, color: colors.ink, lineHeight: 25 },
  heading: { fontSize: 23, lineHeight: 37, fontWeight: '800' },
  muted: { color: colors.muted, fontSize: 13, lineHeight: 22 },
  action: { minHeight: 52, borderRadius: 16, backgroundColor: colors.red, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 13, paddingVertical: 10 },
  actionText: { fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  secondary: { backgroundColor: colors.paleRed },
  pressed: { opacity: 0.78 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  barLabel: { fontWeight: '700', flexShrink: 1 },
  iconButton: { minWidth: 48, minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8, paddingRight: 12, borderColor: colors.line, borderWidth: 1, borderRadius: 19, backgroundColor: colors.white, minHeight: 78 },
  rowCopy: { flex: 1, gap: 2 },
  rowTitle: { fontWeight: '700', fontSize: 15 },
  thumbnail: { width: 70, height: 62, borderRadius: 12, backgroundColor: colors.paleRed },
  empty: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 18, padding: 22, gap: 10, alignItems: 'center' },
  emptyText: { textAlign: 'center', color: colors.muted },
});
