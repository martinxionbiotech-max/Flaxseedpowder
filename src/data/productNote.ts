// Product-page only notes (purchase angle). Deliberately worded differently
// from SPEC_IDENTITY so the product page does not repeat the specification text.
export type ProductNote = { en: string; zh: string };

export const PRODUCT_NOTE: Record<string, ProductNote> = {
  'brown-flaxseed': {
    en: 'Buy it as whole seed when you want to control the milling step yourself. The question to settle before the price is which path the lot is for — feed or food — because the paperwork that travels with it is not the same. Ask for the current lot\'s moisture and cleaning record; skip it if you need a powder this week, since that is a different product.',
    zh: '整籽适合想自己控制研磨环节的买家。谈价格前先定这批货走饲料还是食品路径——随货的文件不一样。索取当批的水分与清理记录；如果你这周就要粉体，别选它，那是另一个产品。',
  },
  'golden-flaxseed': {
    en: 'Choose golden seed only when the finished product is light-coloured: bread, pale kibble, retail packs where a brown fleck would show. You are paying for colour sorting, so ask to see the sorter record and the retained sample under the light you will judge it in. If colour is not visible in the end product, brown seed does the same job for less.',
    zh: '只有在成品颜色浅时才选黄金籽：浅色面包、浅色宠粮、深色斑点会显出来的零售包装。你付的是色选的钱，所以要索取色选记录，并在你判断颜色的同一光源下看留样。如果成品上看不出颜色，棕色籽一样用，更便宜。',
  },
  'flaxseed-powder-40-mesh': {
    en: 'Pick 40 mesh if your mixer can handle a visibly coarse granulation and you want less dust than the fine powders. Ask for the sieve result and the oversize fraction — that is what tells you whether your blend will separate. If your line is new to flaxseed, ask for a production sample, not a bench sample, and run it in the real mixer before you commit.',
    zh: '如果混合机能处理肉眼可见的粗颗粒、又想比细粉少起尘，就选 40 目。要筛分结果与筛上物比例——它们决定你的配料会不会分离。产线第一次用亚麻籽，就索要生产状态样品而不是台架样品，在真实混合机里试过再下单。',
  },
  'flaxseed-powder-80-mesh': {
    en: 'Eighty mesh is the usual first trial for pet food and premixes — fine enough to disappear, coarse enough not to dust the room. Ask for the sieve stack and moisture together, then test caking in your own store: at this size moisture shows up as clumps before any lab number flags it. If the trial works at the bench, repeat with your silo or bag station.',
    zh: '80 目通常是宠粮和预拌料的首试档——细到看不见，又粗到不至于满屋扬尘。把筛组结果和水分一起要，再在自己的仓库里试结块：这个粒径下，水分还没等检测数字报警，先以结块的形式出现。台架试过之后，再用自家料仓或拆袋工位试一遍。',
  },
  'flaxseed-powder-120-mesh': {
    en: 'Ask for 120 mesh for slurries and suspensions where the mouthfeel has to be smooth, or as a minor ingredient in a dry blend. Dust and bridging are the two things to plan for: check the packing and ask how the lot travelled, because a fine powder that was loose in a sample can arrive compacted. Run a hopper trial before you scale. Do not pick it expecting the same flow as 40 mesh.',
    zh: '要口感顺滑的浆料、悬浮液，或作为干混里的少量配料时，选 120 目。要预先考虑扬尘和架桥两件事：看包装、问这批怎么运的，因为样品里松散的细粉到货可能已被压实。放大用量前先做料斗试验。别指望它有 40 目那样的流动性。',
  },
  'flaxseed-oil': {
    en: 'Whole-seed oil is the default when the requirement is omega-3 at the lowest cost per kilo. Ask how the drum or jerrycan is packed and what the transit temperature will be — light and heat move peroxide value more than the press does. Compare it against kernel oil only if flavour matters; otherwise you are paying for a cleaner taste you do not need.',
    zh: '按每公斤最低成本要 ω-3 时，全籽油是默认选择。要问清钢桶或塑料桶怎么包、运输温度大概多少——光照和热量对过氧化值的影响比压榨机大。只有风味重要时才去比籽仁油；否则你付的是自己并不需要的清淡口感。',
  },
  'flaxseed-kernel-oil': {
    en: 'Pick kernel oil when the application tastes the oil — a dressing, a softgel, a food where a milder note matters. Ask which feedstock the lot was pressed from and whether the meal is dehulled or whole, because that is also what your feed-side documents will say. If the spec is omega-3 content and price, whole-seed oil is the fairer comparison.',
    zh: '要让产品尝得出油本身的风味——沙拉汁、软胶囊、讲究清淡的食品——就选籽仁油。要问清该批用什么原料压榨、饼粕是脱壳还是整籽，因为饲料侧的单证也是这么写的。如果指标只是 ω-3 含量与价格，全籽油才是公平的对照。',
  },
  'flaxseed-hulls': {
    en: 'Hulls are for fibre and water-holding, not for oil or protein. Buy them where you can test hydration at your own inclusion rate: a hull lot that swells quickly behaves differently in a mixer from one that does not. Ask whether the lot is flaked or milled and check the moisture — a hull that has taken up water sets in the bag before it reaches a mixer.',
    zh: '壳是用来补纤维和持水的，不是补油或蛋白。买之前先按自己的添加量做一次水化试验：膨胀快的壳在混合机里的表现和慢的不一样。要问清是压片还是磨碎，并核对水分——吸了水的壳到手前就在袋里结块了。',
  },
  'flaxseed-hull-powder': {
    en: 'Hull powder suits low-dose fibre addition where a flake would not disperse. Ask the mesh and run a simple hydration check at your dose — that answers more than the sheet does. Keep it as its own line item: it is a different identity from whole hulls, and quoting it on the hulls sheet will misstate the particle form.',
    zh: '壳粉适合低添加量的纤维补充，尤其是片状壳分散不开的时候。问清目数，在你的添加量下做一次简单的水化试验——比看规格书有用。把它单独列项：它与整壳是两个身份，按壳的规格书报壳粉会把粒径形态说错。',
  },
};
