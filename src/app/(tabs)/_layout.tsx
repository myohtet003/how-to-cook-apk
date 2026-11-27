import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, Icon } from '../../components/ui';

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return <Tabs screenOptions={{
    headerShown: false, tabBarActiveTintColor: colors.redDark, tabBarInactiveTintColor: colors.muted,
    tabBarLabelStyle: { fontSize: 12, lineHeight: 24, fontWeight: '700' },
    tabBarItemStyle: { minHeight: 48 },
    tabBarStyle: {
      backgroundColor: colors.white, borderTopColor: colors.line,
      height: 68 + bottom, paddingTop: 5, paddingBottom: 5 + bottom,
    },
  }}>
    <Tabs.Screen name="index" options={{ title: 'ပင်မ', tabBarIcon: ({ focused }) => <Icon name="home-variant-outline" color={focused ? colors.redDark : colors.muted} /> }} />
    <Tabs.Screen name="saved" options={{ title: 'သိမ်းထားသောဟင်း', tabBarIcon: ({ focused }) => <Icon name="bookmark-outline" color={focused ? colors.redDark : colors.muted} /> }} />
  </Tabs>;
}
