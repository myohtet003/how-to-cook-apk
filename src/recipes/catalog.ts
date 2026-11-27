export const cuisines = [
  { id: 'myanmar', title: 'မြန်မာ', english: 'Myanmar', tint: '#F4E2C9', ink: '#6C4320', icon: 'rice' },
  { id: 'thai', title: 'ထိုင်း', english: 'Thai', tint: '#DFE7D9', ink: '#2F553E', icon: 'leaf' },
  { id: 'korean', title: 'ကိုရီးယား', english: 'Korean', tint: '#F5DFDA', ink: '#883625', icon: 'chili-mild' },
] as const;

export type CuisineId = (typeof cuisines)[number]['id'];
export type Ingredient = { id: string; name: string; amount: string };
export type Step = { id: string; title: string; instruction: string; heat?: string; seconds?: number };
export type Recipe = {
  id: string;
  cuisineId: CuisineId;
  title: string;
  aliases: string[];
  description: string;
  servings: number;
  prep: number;
  cook: number;
  ingredients: Ingredient[];
  steps: Step[];
};

export const recipes: Recipe[] = [
  {
    id: 'kimchi-fried-rice', cuisineId: 'korean', title: 'ကင်မ်ချီထမင်းကြော်',
    aliases: ['Kimchi fried rice', 'Kimchi-bokkeumbap', 'ကင်ချီ', 'ကင်မ်ချီ'],
    description: 'ကင်မ်ချီရဲ့ ချဉ်စပ်အရသာနဲ့ နှမ်းဆီနံ့မွှေးတဲ့ ဒယ်အိုးတစ်လုံးစာ ထမင်းကြော်။',
    servings: 2, prep: 5, cook: 10,
    ingredients: [
      { id: 'rice', name: 'ချက်ပြီးသား ထမင်း', amount: '၂ ခွက်' },
      { id: 'kimchi', name: 'လှီးထားသော ကင်မ်ချီ', amount: '¾ ခွက်' },
      { id: 'juice', name: 'ကင်မ်ချီအရည်', amount: 'စားပွဲတင်ဇွန်း ၂ ဇွန်း' },
      { id: 'paste', name: 'ကိုရီးယား ငရုတ်သီးအနှစ်', amount: 'စားပွဲတင်ဇွန်း ၁ ဇွန်း' },
      { id: 'oil', name: 'ဟင်းသီးဟင်းရွက်ဆီ', amount: 'စားပွဲတင်ဇွန်း ၁ ဇွန်း' },
      { id: 'sesame', name: 'နှမ်းဆီ', amount: 'လက်ဖက်ရည်ဇွန်း ၁ ဇွန်း' },
      { id: 'onion', name: 'ကြက်သွန်မြိတ်', amount: '၁ ပင်' },
    ],
    steps: [
      { id: 'prepare', title: 'ပစ္စည်းပြင်ပါ', instruction: 'ကင်မ်ချီ ¾ ခွက်နဲ့ ကြက်သွန်မြိတ် ၁ ပင်ကို လှီးပါ။ ထမင်း ၂ ခွက်ကို အလုံးအခဲမရှိအောင် ဖြေထားပါ။' },
      { id: 'fry-kimchi', title: 'ကင်မ်ချီ ဆီသတ်ပါ', instruction: 'ဒယ်အိုးပူလာရင် ဟင်းသီးဟင်းရွက်ဆီ စားပွဲတင်ဇွန်း ၁ ဇွန်းနဲ့ ကင်မ်ချီ ¾ ခွက် ထည့်ပြီး မွှေပါ။', heat: 'မီးအလယ်အလတ်', seconds: 60 },
      { id: 'add-rice', title: 'ထမင်းထည့်ကြော်ပါ', instruction: 'ထမင်း ၂ ခွက်၊ ကင်မ်ချီအရည် စားပွဲတင်ဇွန်း ၂ ဇွန်းနဲ့ ငရုတ်သီးအနှစ် စားပွဲတင်ဇွန်း ၁ ဇွန်းထည့်ပါ။ အရောင်ညီပြီး တစ်အိုးလုံး ပူလာတဲ့အထိ မွှေပါ။', heat: 'မီးအလယ်အလတ်', seconds: 300 },
      { id: 'finish', title: 'နှမ်းဆီနဲ့ အနံ့သတ်ပါ', instruction: 'မီးပိတ်ပြီး နှမ်းဆီ လက်ဖက်ရည်ဇွန်း ၁ ဇွန်းနဲ့ လှီးထားတဲ့ ကြက်သွန်မြိတ်ကို ထည့်မွှေပါ။ ပန်းကန်ထဲ ပြောင်းထည့်ပြီး စားသုံးပါ။' },
    ],
  },
  {
    id: 'pad-kra-pao', cuisineId: 'thai', title: 'ထိုင်းပင်စိမ်း ကြက်သားကြော်',
    aliases: ['Pad Kra Pao', 'Pad Gaprao', 'Thai basil chicken', 'ပတ်ကရာပေါင်'],
    description: 'ပင်စိမ်းနံ့၊ ကြက်သွန်ဖြူနဲ့ ငရုတ်သီးတို့ ပေါင်းစပ်ထားတဲ့ ထိုင်းကြက်သားကြော်။',
    servings: 2, prep: 10, cook: 10,
    ingredients: [
      { id: 'chicken', name: 'ကြိတ်ထားသော ကြက်သား', amount: '၂၅၀ ဂရမ်' },
      { id: 'basil', name: 'ပင်စိမ်းရွက်', amount: '၁ ခွက်' },
      { id: 'garlic', name: 'ကြက်သွန်ဖြူ', amount: '၃ မွှာ' },
      { id: 'chili', name: 'ငရုတ်သီးစိမ်း', amount: '၁ တောင့်' },
      { id: 'oil', name: 'ဟင်းသီးဟင်းရွက်ဆီ', amount: 'စားပွဲတင်ဇွန်း ၁ ဇွန်း' },
      { id: 'sauce', name: 'ခရုဆီ', amount: 'စားပွဲတင်ဇွန်း ၁ ဇွန်း' },
      { id: 'soy', name: 'ပဲငံပြာရည်အကြည်', amount: 'လက်ဖက်ရည်ဇွန်း ၂ ဇွန်း' },
    ],
    steps: [
      { id: 'prepare', title: 'ဆော့စ်နဲ့ ပစ္စည်းပြင်ပါ', instruction: 'ကြက်သွန်ဖြူ ၃ မွှာနဲ့ ငရုတ်သီး ၁ တောင့်ကို နုပ်နုပ်စင်းပါ။ ခရုဆီ စားပွဲတင်ဇွန်း ၁ ဇွန်းနဲ့ ပဲငံပြာရည် လက်ဖက်ရည်ဇွန်း ၂ ဇွန်းကို ရောထားပါ။' },
      { id: 'aromatics', title: 'ကြက်သွန်ဖြူ ဆီသတ်ပါ', instruction: 'ဆီ စားပွဲတင်ဇွန်း ၁ ဇွန်းကို အပူပေးပါ။ ကြက်သွန်ဖြူနဲ့ ငရုတ်သီး ထည့်ပြီး မွှေးလာတဲ့အထိ မွှေပါ။', heat: 'မီးအလယ်အလတ်' },
      { id: 'chicken', title: 'ကြက်သားထည့်ကြော်ပါ', instruction: 'ကြက်သား ၂၅၀ ဂရမ်ထည့်ပြီး အတုံးမကျန်အောင် မွှေပါ။ ဆော့စ်ထည့်ပါ။ အစားအစာအပူချိန်တိုင်းကိရိယာနဲ့ တိုင်းပြီး ကြက်သား 74°C ရောက်တဲ့အထိ ဆက်ချက်ပါ။', heat: 'မီးအလယ်အလတ်မှ မီးပြင်း' },
      { id: 'basil', title: 'ပင်စိမ်းထည့်ပါ', instruction: 'မီးပိတ်ပြီး ပင်စိမ်းရွက် ၁ ခွက် ထည့်ပါ။ အရွက်ပျော့လာအောင် ခဏမွှေပြီး ထမင်းနဲ့ တွဲစားပါ။' },
    ],
  },
  {
    id: 'burmese-chicken-curry', cuisineId: 'myanmar', title: 'ကြက်သားဆီပြန်',
    aliases: ['Burmese chicken curry', 'Kyet thar see pyan', 'ကြက်သားဟင်း', 'ကြက်သားဆီပြန်ချက်'],
    description: 'ကြက်သွန်နဲ့ ခရမ်းချဉ်သီးဟင်းအနှစ် ပါတဲ့ မြန်မာအိမ်ချက် ကြက်သားဟင်း။',
    servings: 3, prep: 15, cook: 30,
    ingredients: [
      { id: 'chicken', name: 'ကြက်သား', amount: '၅၀၀ ဂရမ်' },
      { id: 'onion', name: 'ကြက်သွန်နီ', amount: '၂ လုံး' },
      { id: 'garlic', name: 'ကြက်သွန်ဖြူ', amount: '၃ မွှာ' },
      { id: 'tomato', name: 'ခရမ်းချဉ်သီး', amount: '၁ လုံး' },
      { id: 'oil', name: 'ဟင်းသီးဟင်းရွက်ဆီ', amount: 'စားပွဲတင်ဇွန်း ၃ ဇွန်း' },
      { id: 'turmeric', name: 'နနွင်းမှုန့်', amount: 'လက်ဖက်ရည်ဇွန်း ½ ဇွန်း' },
      { id: 'salt', name: 'ဆား', amount: 'လက်ဖက်ရည်ဇွန်း ½ ဇွန်း' },
      { id: 'water', name: 'ရေ', amount: '½ ခွက်' },
    ],
    steps: [
      { id: 'prepare', title: 'ကြက်သား နယ်ပါ', instruction: 'ကြက်သား ၅၀၀ ဂရမ်ကို အရွယ်တူ အတုံးများ တုံးပါ။ နနွင်းမှုန့်နဲ့ ဆား လက်ဖက်ရည်ဇွန်း ½ ဇွန်းစီ ထည့်နယ်ပါ။' },
      { id: 'base', title: 'ဟင်းအနှစ် ဆီသတ်ပါ', instruction: 'ဆီ စားပွဲတင်ဇွန်း ၃ ဇွန်း အပူပေးပါ။ စင်းထားတဲ့ ကြက်သွန်နီ ၂ လုံး၊ ကြက်သွန်ဖြူ ၃ မွှာကို ထည့်ပါ။ ပျော့လာရင် လှီးထားတဲ့ ခရမ်းချဉ်သီး ၁ လုံး ထည့်မွှေပါ။', heat: 'မီးအလယ်အလတ်' },
      { id: 'simmer', title: 'ကြက်သားကို နှပ်ပါ', instruction: 'ကြက်သား ထည့်မွှေပါ။ ရေ ½ ခွက်ထည့်ပြီး ပွက်လာရင် မီးလျှော့ပြီး အဖုံးအုပ်ပါ။ ရေခန်းလွန်းရင် ရေနည်းနည်းထပ်ထည့်ပါ။', heat: 'မီးအေး', seconds: 1200 },
      { id: 'finish', title: 'ကျက်မကျက် စစ်ပါ', instruction: 'အထူဆုံး ကြက်သားတုံးရဲ့ အတွင်းအပူချိန် 74°C ရောက်တာကို စစ်ပါ။ လိုအပ်ရင် ဆက်ချက်ပါ။ ကျက်ပြီး ဟင်းအနှစ် ပျစ်လာရင် မီးပိတ်ပါ။' },
    ],
  },
];

export const featuredRecipe = recipes[0];
export const getRecipe = (id: string) => recipes.find((recipe) => recipe.id === id);
export const getCuisine = (id: string) => cuisines.find((cuisine) => cuisine.id === id);

export function searchRecipes(query: string) {
  const normalize = (text: string) => text.normalize('NFC').toLowerCase().replace(/\s+/g, '');
  const normalizedQuery = normalize(query);
  return recipes.filter((recipe) =>
    [recipe.title, ...recipe.aliases].some((title) => normalize(title).includes(normalizedQuery)),
  );
}
