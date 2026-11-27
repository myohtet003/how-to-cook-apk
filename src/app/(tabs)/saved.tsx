import { SafeAreaView } from 'react-native-safe-area-context';
import { Empty, Heading, Page, RecipeRow, styles } from '../../components/ui';
import { recipes } from '../../recipes/catalog';
import { useKitchen } from '../../state/kitchen';

export default function Saved() {
  const { data } = useKitchen();
  const saved = recipes.filter((recipe) => data.saved.includes(recipe.id));
  return <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
    <Page>
      <Heading>သိမ်းထားသောဟင်းများ</Heading>
      {saved.length ? saved.map((recipe) => <RecipeRow key={recipe.id} recipe={recipe} />)
        : <Empty icon="bookmark-outline" text="နောက်တစ်ခါ ပြန်ချက်ချင်တဲ့ဟင်းကို ဟင်းအသေးစိတ်မှာ သိမ်းထားနိုင်ပါတယ်။" />}
    </Page>
  </SafeAreaView>;
}
