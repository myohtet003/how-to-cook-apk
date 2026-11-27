import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackBar, Empty, Heading, Page, RecipeRow, styles } from '../../components/ui';
import { getCuisine, recipes } from '../../recipes/catalog';

export default function CuisineScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cuisine = getCuisine(id);
  return <SafeAreaView style={styles.page}>
    <Page>
      <BackBar label="ဟင်းအမျိုးအစား" />
      {cuisine ? <>
        <Heading>{cuisine.title} ဟင်းချက်နည်းများ</Heading>
        {recipes.filter((recipe) => recipe.cuisineId === id).map((recipe) => <RecipeRow key={recipe.id} recipe={recipe} />)}
      </> : <Empty icon="silverware-fork-knife" text="ဒီဟင်းအမျိုးအစားကို မတွေ့ပါ။" />}
    </Page>
  </SafeAreaView>;
}
