import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, Copy } from '../components/ui';
import { KitchenProvider, useKitchen } from '../state/kitchen';

function Navigation() {
  const { ready, storageError } = useKitchen();
  return <>
    <StatusBar style="dark" />
    {ready ? <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }} />
      : <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.paper }}><ActivityIndicator color={colors.red} accessibilityLabel="ဖွင့်နေသည်" /></View>}
    {storageError && <SafeAreaView edges={['bottom']} style={{ backgroundColor: colors.paleRed, paddingHorizontal: 16 }}>
      <Copy accessibilityLiveRegion="polite">ဖုန်းထဲက အချက်အလက် ဖတ်ခြင်း သို့မဟုတ် သိမ်းခြင်း မအောင်မြင်ပါ။</Copy>
    </SafeAreaView>}
  </>;
}

export default function RootLayout() {
  return <KitchenProvider><Navigation /></KitchenProvider>;
}
