import { createClient } from '@sanity/client';

const client = createClient({
  projectId: '04zchr18',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skAz0BrBqTHgFEZheMEDL9SMVwMnsMgZVNTlWP6kTvGquWBc4w4YuqBbCDiKXHzXHWDuMnVEkUb5BeCVbbIZBm5RKRd05abmcIz3uE1fvtkDyW3Z2JnAv3RrwWBJUssPX1DyrnrY1CPWZ7GmPHQiLAxgfLiDuaSh84Upkr03PAO6g15coHzk',
  useCdn: false,
});

const CATEGORIAS = [
  { id: 'cat-sashimi',    es: 'Sashimi',          en: 'Sashimi',         eu: 'Sashimi',          ja: '刺身',     orden: 1 },
  { id: 'cat-nigiri',     es: 'Nigirizushi',       en: 'Nigiri',          eu: 'Nigirizushi',      ja: '握り寿司', orden: 2 },
  { id: 'cat-maki',       es: 'Maki & Rolls',      en: 'Maki & Rolls',    eu: 'Maki & Rollak',    ja: '巻き寿司', orden: 3 },
  { id: 'cat-temaki',     es: 'Temaki',            en: 'Temaki',          eu: 'Temaki',            ja: '手巻き',   orden: 4 },
  { id: 'cat-entrantes',  es: 'Entrantes',         en: 'Starters',        eu: 'Sarrerak',         ja: '前菜',     orden: 5 },
  { id: 'cat-caliente',   es: 'Cocina caliente',   en: 'Hot dishes',      eu: 'Plater beroak',    ja: '温かい料理', orden: 6 },
  { id: 'cat-yakitori',   es: 'Yakitori & Robata', en: 'Yakitori & Robata', eu: 'Yakitori',       ja: '焼き鳥',   orden: 7 },
  { id: 'cat-udon',       es: 'Udon & Ramen',      en: 'Udon & Ramen',    eu: 'Udon & Ramen',     ja: 'うどん・ラーメン', orden: 8 },
  { id: 'cat-tempura',    es: 'Tempura',           en: 'Tempura',         eu: 'Tempura',           ja: '天ぷら',   orden: 9 },
  { id: 'cat-ensaladas',  es: 'Ensaladas',         en: 'Salads',          eu: 'Entsaladak',       ja: 'サラダ',   orden: 10 },
  { id: 'cat-postres',    es: 'Postres',           en: 'Desserts',        eu: 'Postreak',         ja: 'デザート', orden: 11 },
  { id: 'cat-omakase',    es: 'Menú Omakase',      en: 'Omakase Menu',    eu: 'Omakase Menua',    ja: 'おまかせ', orden: 12 },
];

const PLATOS = [
  // SASHIMI (10 platos)
  { cat:'cat-sashimi', es:'Sashimi de atún rojo',en:'Bluefin tuna sashimi',eu:'Atun gorriko sashimia',ja:'本マグロ刺身',precio:24,orden:1,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-sashimi', es:'Sashimi de salmón',en:'Salmon sashimi',eu:'Izokinen sashimia',ja:'サーモン刺身',precio:18,orden:2,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-sashimi', es:'Sashimi de hamachi',en:'Yellowtail sashimi',eu:'Hamachi sashimia',ja:'ハマチ刺身',precio:20,orden:3,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-sashimi', es:'Sashimi de vieira',en:'Scallop sashimi',eu:'Vieira sashimia',ja:'ホタテ刺身',precio:22,orden:4,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-sashimi', es:'Sashimi de lubina',en:'Sea bass sashimi',eu:'Lupina sashimia',ja:'スズキ刺身',precio:19,orden:5,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-sashimi', es:'Sashimi mixto (9 piezas)',en:'Mixed sashimi (9 pcs)',eu:'Sashimi mistoa (9 pieza)',ja:'盛り合わせ刺身',precio:32,orden:6,crudo:true,sinGluten:true,destacado:true,alergenos:['pescado','moluscos'] },
  { cat:'cat-sashimi', es:'Sashimi de anguila',en:'Eel sashimi',eu:'Aingirenaren sashimia',ja:'鰻刺身',precio:21,orden:7,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-sashimi', es:'Sashimi de erizo (uni)',en:'Sea urchin sashimi',eu:'Triku sashimia',ja:'ウニ刺身',precio:28,orden:8,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-sashimi', es:'Tataki de atún',en:'Tuna tataki',eu:'Atun tatakia',ja:'マグロたたき',precio:22,orden:9,crudo:true,sinGluten:true,alergenos:['pescado','soja'] },
  { cat:'cat-sashimi', es:'Sashimi de pulpo',en:'Octopus sashimi',eu:'Olagarro sashimia',ja:'タコ刺身',precio:17,orden:10,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  // NIGIRI (16 platos)
  { cat:'cat-nigiri', es:'Nigiri de atún',en:'Tuna nigiri',eu:'Atun nigiria',ja:'マグロ握り',precio:6,orden:1,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de salmón',en:'Salmon nigiri',eu:'Izokinen nigiria',ja:'サーモン握り',precio:5,orden:2,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de hamachi',en:'Yellowtail nigiri',eu:'Hamachi nigiria',ja:'ハマチ握り',precio:6,orden:3,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de wagyu A5',en:'Wagyu A5 nigiri',eu:'Wagyu A5 nigiria',ja:'和牛A5握り',precio:16,orden:4,sinGluten:true,destacado:true,alergenos:[] },
  { cat:'cat-nigiri', es:'Nigiri de vieira',en:'Scallop nigiri',eu:'Vieira nigiria',ja:'ホタテ握り',precio:7,orden:5,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-nigiri', es:'Nigiri de uni',en:'Sea urchin nigiri',eu:'Triku nigiria',ja:'ウニ握り',precio:14,orden:6,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-nigiri', es:'Nigiri de erizo con foie',en:'Sea urchin & foie nigiri',eu:'Triku eta foie nigiria',ja:'ウニフォアグラ握り',precio:18,orden:7,crudo:true,sinGluten:true,destacado:true,alergenos:['moluscos'] },
  { cat:'cat-nigiri', es:'Nigiri de langostino',en:'Prawn nigiri',eu:'Gambaren nigiria',ja:'エビ握り',precio:5.5,orden:8,sinGluten:true,alergenos:['crustaceos'] },
  { cat:'cat-nigiri', es:'Nigiri de pez mantequilla',en:'Butterfish nigiri',eu:'Gurin arrainaren nigiria',ja:'バター魚握り',precio:7,orden:9,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de pargo',en:'Snapper nigiri',eu:'Pargoaren nigiria',ja:'タイ握り',precio:6,orden:10,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de anguila',en:'Eel nigiri',eu:'Aingirenaren nigiria',ja:'鰻握り',precio:7,orden:11,sinGluten:true,alergenos:['pescado','soja'] },
  { cat:'cat-nigiri', es:'Nigiri de trucha',en:'Trout nigiri',eu:'Amuarrainaren nigiria',ja:'マス握り',precio:5.5,orden:12,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de caballa',en:'Mackerel nigiri',eu:'Berdelen nigiria',ja:'サバ握り',precio:5,orden:13,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-nigiri', es:'Nigiri de tamago',en:'Egg nigiri',eu:'Arrautza nigiria',ja:'玉子握り',precio:4,orden:14,sinGluten:true,vegano:false,alergenos:['huevo'] },
  { cat:'cat-nigiri', es:'Nigiri de tofu sellado (v)',en:'Seared tofu nigiri (v)',eu:'Tofu nigiria (b)',ja:'焼き豆腐握り',precio:4.5,orden:15,sinGluten:true,vegano:true,alergenos:['soja'] },
  { cat:'cat-nigiri', es:'Selección 8 nigiris del chef',en:'Chef\'s 8-piece nigiri selection',eu:'Sukaldariak 8 nigiri',ja:'シェフのにぎり8貫',precio:38,orden:16,crudo:true,sinGluten:true,destacado:true,alergenos:['pescado','moluscos'] },
  // MAKI & ROLLS (18 platos)
  { cat:'cat-maki', es:'California roll',en:'California roll',eu:'California roll-a',ja:'カリフォルニアロール',precio:14,orden:1,sinGluten:false,alergenos:['crustaceos','soja','sesamo'] },
  { cat:'cat-maki', es:'Spicy tuna roll',en:'Spicy tuna roll',eu:'Spicy tuna roll-a',ja:'スパイシーツナロール',precio:15,orden:2,crudo:true,picante:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', es:'Dragon roll (anguila & aguacate)',en:'Dragon roll (eel & avocado)',eu:'Dragon roll-a',ja:'ドラゴンロール',precio:18,orden:3,sinGluten:false,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', es:'Rainbow roll',en:'Rainbow roll',eu:'Rainbow roll-a',ja:'レインボーロール',precio:20,orden:4,crudo:true,alergenos:['pescado','crustaceos','soja','sesamo'] },
  { cat:'cat-maki', es:'Futomaki vegano',en:'Vegan futomaki',eu:'Futomaki beganoa',ja:'野菜太巻き',precio:12,orden:5,vegano:true,sinGluten:false,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', es:'Hosomaki de pepino (v)',en:'Cucumber hosomaki (v)',eu:'Pepino hosomakia',ja:'きゅうり細巻き',precio:8,orden:6,vegano:true,sinGluten:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', es:'Hosomaki de atún',en:'Tuna hosomaki',eu:'Atun hosomakia',ja:'マグロ細巻き',precio:10,orden:7,crudo:true,sinGluten:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', es:'Spider roll (cangrejo blando)',en:'Spider roll (soft shell crab)',eu:'Spider roll-a',ja:'スパイダーロール',precio:19,orden:8,alergenos:['crustaceos','soja','sesamo','gluten'] },
  { cat:'cat-maki', es:'Tempura roll de gambas',en:'Prawn tempura roll',eu:'Ganbaren tempura roll-a',ja:'エビ天ぷらロール',precio:16,orden:9,alergenos:['crustaceos','gluten','soja','sesamo'] },
  { cat:'cat-maki', es:'Volcano roll (spicy)',en:'Volcano roll (spicy)',eu:'Bolkan roll-a (pikantea)',ja:'ボルケーノロール',precio:17,orden:10,picante:true,alergenos:['pescado','soja','sesamo','gluten'] },
  { cat:'cat-maki', es:'Maki de salmón & aguacate',en:'Salmon & avocado maki',eu:'Izokina & ahuakate makia',ja:'サーモンアボカド巻き',precio:14,orden:11,crudo:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', es:'Maki de wagyu flameado',en:'Flamed wagyu maki',eu:'Wagyu erreak makia',ja:'炙り和牛巻き',precio:22,orden:12,destacado:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', es:'Maki de pato & trufa',en:'Duck & truffle maki',eu:'Ahate & trufazko makia',ja:'鴨とトリュフの巻き',precio:21,orden:13,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', es:'Uramaki de gambas con mayonesa',en:'Prawn uramaki with mayo',eu:'Ganbaren uramakia maionesekin',ja:'エビ裏巻き',precio:15,orden:14,alergenos:['crustaceos','huevo','soja','sesamo','gluten'] },
  { cat:'cat-maki', es:'Maki de seta shiitake (v)',en:'Shiitake mushroom maki (v)',eu:'Shiitake perretxiko makia (b)',ja:'しいたけ巻き',precio:11,orden:15,vegano:true,sinGluten:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', es:'Maki de bogavante',en:'Lobster maki',eu:'Otarrainen makia',ja:'ロブスター巻き',precio:26,orden:16,crudo:false,alergenos:['crustaceos','soja','sesamo'] },
  { cat:'cat-maki', es:'Maki de erizo con trufa',en:'Sea urchin & truffle maki',eu:'Triku eta trufazko makia',ja:'ウニとトリュフの巻き',precio:28,orden:17,crudo:true,destacado:true,alergenos:['moluscos','soja','sesamo'] },
  { cat:'cat-maki', es:'Maki especial del día',en:'Daily special maki',eu:'Eguneko makia',ja:'本日の巻き',precio:18,orden:18,crudo:true,alergenos:['pescado','soja','sesamo'] },
  // TEMAKI (6 platos)
  { cat:'cat-temaki', es:'Temaki de atún picante',en:'Spicy tuna temaki',eu:'Atun pikante temakia',ja:'スパイシーツナ手巻き',precio:9,orden:1,crudo:true,picante:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', es:'Temaki de salmón',en:'Salmon temaki',eu:'Izokinen temakia',ja:'サーモン手巻き',precio:8,orden:2,crudo:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', es:'Temaki de langostino',en:'Prawn temaki',eu:'Gambaren temakia',ja:'エビ手巻き',precio:8.5,orden:3,alergenos:['crustaceos','soja','sesamo'] },
  { cat:'cat-temaki', es:'Temaki de aguacate (v)',en:'Avocado temaki (v)',eu:'Ahuakatezko temakia (b)',ja:'アボカド手巻き',precio:7,orden:4,vegano:true,sinGluten:true,alergenos:['soja','sesamo'] },
  { cat:'cat-temaki', es:'Temaki de atún & foie',en:'Tuna & foie temaki',eu:'Atun eta foie temakia',ja:'マグロとフォアグラ手巻き',precio:16,orden:5,crudo:true,destacado:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', es:'Temaki de uni & ikura',en:'Uni & ikura temaki',eu:'Uni eta ikura temakia',ja:'ウニいくら手巻き',precio:18,orden:6,crudo:true,alergenos:['moluscos','pescado','soja','sesamo'] },
  // ENTRANTES (16 platos)
  { cat:'cat-entrantes', es:'Edamame',en:'Edamame',eu:'Edamame',ja:'枝豆',precio:5,orden:1,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-entrantes', es:'Edamame picante',en:'Spicy edamame',eu:'Edamame pikantea',ja:'辛い枝豆',precio:5.5,orden:2,vegano:true,sinGluten:true,picante:true,alergenos:['soja'] },
  { cat:'cat-entrantes', es:'Gyoza de cerdo (5 uds)',en:'Pork gyoza (5 pcs)',eu:'Txerri gyoza (5 ale)',ja:'豚餃子',precio:9,orden:3,alergenos:['gluten','soja'] },
  { cat:'cat-entrantes', es:'Gyoza de verduras (v, 5 uds)',en:'Vegetable gyoza (v, 5 pcs)',eu:'Barazkien gyoza (b)',ja:'野菜餃子',precio:8.5,orden:4,vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-entrantes', es:'Karaage de pollo',en:'Chicken karaage',eu:'Oilasko karaagea',ja:'鶏から揚げ',precio:12,orden:5,alergenos:['gluten','soja','sesamo'] },
  { cat:'cat-entrantes', es:'Takoyaki (6 uds)',en:'Takoyaki (6 pcs)',eu:'Takoyakia (6 ale)',ja:'たこ焼き',precio:11,orden:6,alergenos:['gluten','huevo','moluscos'] },
  { cat:'cat-entrantes', es:'Chawanmushi de uni',en:'Sea urchin chawanmushi',eu:'Uni chawanmushia',ja:'ウニ茶碗蒸し',precio:18,orden:7,sinGluten:true,destacado:true,alergenos:['huevo','moluscos'] },
  { cat:'cat-entrantes', es:'Ensaladilla de cangrejo',en:'Crab salad',eu:'Karramarro entsaladilla',ja:'カニサラダ',precio:14,orden:8,sinGluten:true,alergenos:['crustaceos','huevo'] },
  { cat:'cat-entrantes', es:'Ostras Gillardeau (2 uds)',en:'Gillardeau oysters (2 pcs)',eu:'Gillardeau ostrak (2 ale)',ja:'ギラルドオイスター',precio:16,orden:9,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-entrantes', es:'Bao de cerdo ibérico',en:'Iberian pork bao',eu:'Txerri iberiar baoa',ja:'イベリコ豚バオ',precio:13,orden:10,alergenos:['gluten','soja'] },
  { cat:'cat-entrantes', es:'Agedashi tofu (v)',en:'Agedashi tofu (v)',eu:'Agedashi tofua (b)',ja:'揚げ出し豆腐',precio:9,orden:11,vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-entrantes', es:'Tartare de wagyu',en:'Wagyu tartare',eu:'Wagyu tartarea',ja:'和牛タルタル',precio:22,orden:12,crudo:true,sinGluten:true,destacado:true,alergenos:['huevo'] },
  { cat:'cat-entrantes', es:'Carpaccio de hamachi & yuzu',en:'Hamachi carpaccio & yuzu',eu:'Hamachi carpaccioa eta yuzua',ja:'ハマチカルパッチョ',precio:19,orden:13,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-entrantes', es:'Sopa miso',en:'Miso soup',eu:'Miso zopa',ja:'味噌汁',precio:4,orden:14,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-entrantes', es:'Caldo dashi',en:'Dashi broth',eu:'Dashi saldo',ja:'出汁',precio:4.5,orden:15,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-entrantes', es:'Sunomono de pepino',en:'Cucumber sunomono',eu:'Pepino sunomono',ja:'きゅうりの酢の物',precio:6,orden:16,vegano:true,sinGluten:true,alergenos:[] },
  // COCINA CALIENTE (18 platos)
  { cat:'cat-caliente', es:'Black cod con miso blanco',en:'Black cod with white miso',eu:'Black cod miso zuriarekin',ja:'銀ダラ西京焼き',precio:28,orden:1,sinGluten:true,destacado:true,alergenos:['pescado','soja'] },
  { cat:'cat-caliente', es:'Lubina en caldo dashi',en:'Sea bass in dashi broth',eu:'Lupina dashi saldoan',ja:'鱸の出汁煮',precio:24,orden:2,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-caliente', es:'Wagyu sukiyaki',en:'Wagyu sukiyaki',eu:'Wagyu sukiyakia',ja:'和牛すき焼き',precio:38,orden:3,sinGluten:false,destacado:true,alergenos:['soja','huevo'] },
  { cat:'cat-caliente', es:'Pollo teriyaki',en:'Chicken teriyaki',eu:'Oilasko teriyakia',ja:'鶏テリヤキ',precio:18,orden:4,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', es:'Costilla de cerdo ibérico',en:'Iberian pork rib',eu:'Txerri iberiar saiheskia',ja:'イベリコ豚リブ',precio:22,orden:5,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', es:'Gambas con mantequilla de miso',en:'Prawns with miso butter',eu:'Gambak miso gurinarekin',ja:'海老の味噌バター焼き',precio:21,orden:6,sinGluten:true,alergenos:['crustaceos','soja','lacteos'] },
  { cat:'cat-caliente', es:'Tofu dengaku',en:'Dengaku tofu',eu:'Dengaku tofua',ja:'田楽豆腐',precio:12,orden:7,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', es:'Salmón con glaseado de soja',en:'Soy-glazed salmon',eu:'Soja bereizitutako izokina',ja:'鮭の照り焼き',precio:22,orden:8,sinGluten:true,alergenos:['pescado','soja'] },
  { cat:'cat-caliente', es:'Chuletón de buey Matsuzaka',en:'Matsuzaka beef chop',eu:'Matsuzaka behi txuleta',ja:'松阪牛の熟成肉',precio:68,orden:9,sinGluten:true,destacado:true,alergenos:[] },
  { cat:'cat-caliente', es:'Pato con salsa ponzu',en:'Duck with ponzu sauce',eu:'Ahatea ponzu saltsarekin',ja:'鴨のポン酢焼き',precio:26,orden:10,sinGluten:true,alergenos:['soja','moluscos'] },
  { cat:'cat-caliente', es:'Rape con dashi y trufa',en:'Monkfish with dashi & truffle',eu:'Sapo-arraina dashi eta trufarekin',ja:'アンコウのだし煮トリュフがけ',precio:30,orden:11,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-caliente', es:'Champiñones enoki a la brasa',en:'Grilled enoki mushrooms',eu:'Erretako enoki perretxikoak',ja:'えのきの炭火焼き',precio:11,orden:12,vegano:true,sinGluten:true,alergenos:[] },
  { cat:'cat-caliente', es:'Anguila kabayaki',en:'Eel kabayaki',eu:'Aingirenaren kabayaki',ja:'鰻の蒲焼き',precio:24,orden:13,sinGluten:false,alergenos:['pescado','soja'] },
  { cat:'cat-caliente', es:'Pargo a la parrilla',en:'Grilled snapper',eu:'Erreko pargoa',ja:'鯛の塩焼き',precio:22,orden:14,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-caliente', es:'Ajos negros con pulpo',en:'Black garlic with octopus',eu:'Beltz baratxuria olagarro',ja:'黒にんにくとタコ',precio:19,orden:15,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-caliente', es:'Shabu-shabu de wagyu (2 pax)',en:'Wagyu shabu-shabu (2 pax)',eu:'Wagyu shabu-shabu (2 pax)',ja:'和牛しゃぶしゃぶ',precio:55,orden:16,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', es:'Tataki de pato & ciruela',en:'Duck tataki & plum',eu:'Ahate tataki & arana',ja:'鴨のたたきと梅',precio:21,orden:17,sinGluten:true,alergenos:[] },
  { cat:'cat-caliente', es:'Bacalao con katsuobushi',en:'Cod with katsuobushi',eu:'Bakailaoa katsuobushirekin',ja:'鱈のかつぶしかけ',precio:20,orden:18,sinGluten:true,alergenos:['pescado'] },
  // YAKITORI (12 platos)
  { cat:'cat-yakitori', es:'Yakitori de pollo (tare)',en:'Chicken yakitori (tare)',eu:'Oilasko yakitoria (tare)',ja:'鶏焼き鳥（たれ）',precio:4.5,orden:1,sinGluten:false,alergenos:['soja'] },
  { cat:'cat-yakitori', es:'Yakitori de pollo (shio)',en:'Chicken yakitori (shio)',eu:'Oilasko yakitoria (shio)',ja:'鶏焼き鳥（塩）',precio:4.5,orden:2,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', es:'Yakitori de alita',en:'Chicken wing yakitori',eu:'Hego-hezur yakitoria',ja:'手羽焼き鳥',precio:5,orden:3,sinGluten:false,alergenos:['soja'] },
  { cat:'cat-yakitori', es:'Corazón de pollo',en:'Chicken heart',eu:'Oilasko bihotza',ja:'鶏ハート焼き鳥',precio:4,orden:4,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', es:'Cebolleta con panceta',en:'Green onion with bacon',eu:'Baratxuria eta urrakin',ja:'ねぎ豚巻き',precio:5.5,orden:5,sinGluten:false,alergenos:['soja'] },
  { cat:'cat-yakitori', es:'Wagyu robata (shio)',en:'Wagyu robata (shio)',eu:'Wagyu robata (shio)',ja:'和牛炉端焼き',precio:14,orden:6,sinGluten:true,destacado:true,alergenos:[] },
  { cat:'cat-yakitori', es:'Enoki con bacon',en:'Enoki with bacon',eu:'Enoki ukiarekin',ja:'えのき豚巻き',precio:5,orden:7,sinGluten:false,alergenos:['soja'] },
  { cat:'cat-yakitori', es:'Pimiento shishito',en:'Shishito pepper',eu:'Shishito piperra',ja:'獅子唐焼き',precio:4,orden:8,vegano:true,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', es:'Berenjenas a la brasa (v)',en:'Grilled eggplant (v)',eu:'Alberjinia erreta (b)',ja:'茄子の炭火焼き',precio:5,orden:9,vegano:true,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', es:'Espárragos con sésamo',en:'Asparagus with sesame',eu:'Azenarioak sesaoarekin',ja:'アスパラのごま焼き',precio:5,orden:10,vegano:true,sinGluten:true,alergenos:['sesamo'] },
  { cat:'cat-yakitori', es:'Tofu dengaku de robata',en:'Robata dengaku tofu',eu:'Robata dengaku tofua',ja:'炉端豆腐田楽',precio:6,orden:11,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-yakitori', es:'Vieiras a la brasa',en:'Grilled scallops',eu:'Erretako biserrak',ja:'帆立の炭火焼き',precio:12,orden:12,sinGluten:true,alergenos:['moluscos'] },
  // UDON & RAMEN (8 platos)
  { cat:'cat-udon', es:'Ramen tonkotsu',en:'Tonkotsu ramen',eu:'Tonkotsu ramen-a',ja:'豚骨ラーメン',precio:16,orden:1,alergenos:['gluten','soja','huevo'] },
  { cat:'cat-udon', es:'Ramen shoyu',en:'Shoyu ramen',eu:'Shoyu ramen-a',ja:'醤油ラーメン',precio:15,orden:2,alergenos:['gluten','soja'] },
  { cat:'cat-udon', es:'Ramen miso & maíz',en:'Miso & corn ramen',eu:'Miso eta artoa ramen-a',ja:'味噌コーンラーメン',precio:14,orden:3,alergenos:['gluten','soja'] },
  { cat:'cat-udon', es:'Udon kake (v)',en:'Kake udon (v)',eu:'Kake udon-a (b)',ja:'かけうどん',precio:11,orden:4,vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', es:'Udon nabeyaki',en:'Nabeyaki udon',eu:'Nabeyaki udon-a',ja:'鍋焼きうどん',precio:18,orden:5,alergenos:['gluten','soja','huevo','crustaceos'] },
  { cat:'cat-udon', es:'Udon de wagyu',en:'Wagyu udon',eu:'Wagyu udon-a',ja:'和牛うどん',precio:24,orden:6,destacado:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', es:'Ramen vegano (v)',en:'Vegan ramen (v)',eu:'Ramen beganoa (b)',ja:'ビーガンラーメン',precio:13,orden:7,vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', es:'Soba de trigo sarraceno & dashi',en:'Buckwheat soba & dashi',eu:'Trigo sarrazenazko soba',ja:'蕎麦と出汁',precio:14,orden:8,sinGluten:false,alergenos:['gluten','pescado','soja'] },
  // TEMPURA (8 platos)
  { cat:'cat-tempura', es:'Tempura mixta (6 piezas)',en:'Mixed tempura (6 pcs)',eu:'Tempura mistoa (6 pieza)',ja:'天ぷら盛り合わせ',precio:18,orden:1,alergenos:['gluten','huevo','crustaceos','pescado'] },
  { cat:'cat-tempura', es:'Tempura de langostinos (4 uds)',en:'Prawn tempura (4 pcs)',eu:'Ganbaren tempura (4 ale)',ja:'エビ天ぷら',precio:16,orden:2,alergenos:['gluten','huevo','crustaceos'] },
  { cat:'cat-tempura', es:'Tempura de verduras (v)',en:'Vegetable tempura (v)',eu:'Barazkien tempura (b)',ja:'野菜天ぷら',precio:12,orden:3,vegano:true,alergenos:['gluten','huevo'] },
  { cat:'cat-tempura', es:'Tempura de seta shiitake',en:'Shiitake tempura',eu:'Shiitake tempura',ja:'しいたけ天ぷら',precio:10,orden:4,vegano:true,alergenos:['gluten','huevo'] },
  { cat:'cat-tempura', es:'Tempura de bogavante',en:'Lobster tempura',eu:'Otarrainen tempura',ja:'ロブスター天ぷら',precio:28,orden:5,alergenos:['gluten','huevo','crustaceos'] },
  { cat:'cat-tempura', es:'Tempura de uni (2 uds)',en:'Uni tempura (2 pcs)',eu:'Uni tempura (2 ale)',ja:'ウニ天ぷら',precio:20,orden:6,alergenos:['gluten','huevo','moluscos'] },
  { cat:'cat-tempura', es:'Kakiage de verduras',en:'Vegetable kakiage',eu:'Barazkien kakiage',ja:'野菜かき揚げ',precio:11,orden:7,vegano:true,alergenos:['gluten','huevo'] },
  { cat:'cat-tempura', es:'Tempura de wagyu & foie',en:'Wagyu & foie tempura',eu:'Wagyu eta foie tempura',ja:'和牛フォアグラ天ぷら',precio:32,orden:8,destacado:true,alergenos:['gluten','huevo'] },
  // ENSALADAS (6 platos)
  { cat:'cat-ensaladas', es:'Ensalada ponzu & salmón',en:'Ponzu salmon salad',eu:'Ponzu eta izokinen entsalada',ja:'ポン酢サーモンサラダ',precio:14,orden:1,sinGluten:true,crudo:true,alergenos:['pescado','soja','moluscos'] },
  { cat:'cat-ensaladas', es:'Ensalada de wakame (v)',en:'Wakame salad (v)',eu:'Wakame entsalada (b)',ja:'わかめサラダ',precio:8,orden:2,vegano:true,sinGluten:true,alergenos:['sesamo'] },
  { cat:'cat-ensaladas', es:'Ensalada de gambas & aguacate',en:'Prawn & avocado salad',eu:'Ganbak & ahuakatezko entsalada',ja:'エビアボカドサラダ',precio:15,orden:3,sinGluten:true,alergenos:['crustaceos','huevo'] },
  { cat:'cat-ensaladas', es:'Ensalada de edamame & tofu (v)',en:'Edamame & tofu salad (v)',eu:'Edamame eta tofu entsalada (b)',ja:'枝豆豆腐サラダ',precio:10,orden:4,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-ensaladas', es:'Ensalada de pulpo & pepino',en:'Octopus & cucumber salad',eu:'Olagarro eta pepino entsalada',ja:'タコきゅうりサラダ',precio:13,orden:5,sinGluten:true,crudo:false,alergenos:['moluscos','sesamo'] },
  { cat:'cat-ensaladas', es:'Lechuga de mar con vinagreta yuzu',en:'Sea lettuce with yuzu vinaigrette',eu:'Itsas letxuga yuzu binaigretarekin',ja:'海藻のゆず酢',precio:9,orden:6,vegano:true,sinGluten:true,alergenos:[] },
  // POSTRES (10 platos)
  { cat:'cat-postres', es:'Mochi de helado (3 uds)',en:'Ice cream mochi (3 pcs)',eu:'Izozki mochi (3 ale)',ja:'アイスモチ',precio:9,orden:1,sinGluten:true,alergenos:['lacteos'] },
  { cat:'cat-postres', es:'Crepe de matcha & frutos rojos',en:'Matcha & berry crepe',eu:'Matcha eta fruitu gorrien crepe-a',ja:'抹茶ベリークレープ',precio:10,orden:2,alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', es:'Tarta de queso japonesa',en:'Japanese cheesecake',eu:'Japoniar gazta tarta',ja:'日本のチーズケーキ',precio:8,orden:3,alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', es:'Helado de sésamo negro',en:'Black sesame ice cream',eu:'Sesamo beltzaren izozkie',ja:'黒ごまアイス',precio:7,orden:4,sinGluten:true,alergenos:['lacteos','sesamo'] },
  { cat:'cat-postres', es:'Dorayaki relleno de anko',en:'Dorayaki with anko filling',eu:'Anko betezko dorayakia',ja:'どら焼き',precio:7,orden:5,alergenos:['gluten','huevo'] },
  { cat:'cat-postres', es:'Tempura de plátano (v)',en:'Banana tempura (v)',eu:'Banana tempura (b)',ja:'バナナ天ぷら',precio:8,orden:6,vegano:true,alergenos:['gluten'] },
  { cat:'cat-postres', es:'Sopa de miso dulce & yuzu',en:'Sweet miso & yuzu soup',eu:'Miso gozo eta yuzu zopa',ja:'甘い味噌柚子スープ',precio:6,orden:7,vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-postres', es:'Torrija de brioche & sakura',en:'Brioche French toast & sakura',eu:'Brioche tostada eta sakura',ja:'ブリオッシュとさくらのフレンチトースト',precio:10,orden:8,alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', es:'Matcha tiramisú',en:'Matcha tiramisú',eu:'Matcha tiramisua',ja:'抹茶ティラミス',precio:9,orden:9,alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', es:'Yokan de fresa & azuki',en:'Strawberry & azuki yokan',eu:'Marrubi eta azuki yokan-a',ja:'いちごと小豆の羊羹',precio:7,orden:10,vegano:true,sinGluten:true,alergenos:[] },
  // OMAKASE (2 menús)
  { cat:'cat-omakase', es:'Menú Omakase Hanami (8 pasos)',en:'Hanami Omakase Menu (8 courses)',eu:'Hanami Omakase Menua (8 urrats)',ja:'花見おまかせ（8コース）',precio:95,orden:1,destacado:true,sinGluten:false,alergenos:['pescado','moluscos','crustaceos','soja','huevo'] },
  { cat:'cat-omakase', es:'Gran Menú Omakase (12 pasos)',en:'Grand Omakase Menu (12 courses)',eu:'Omakase Menu Handia (12 urrats)',ja:'グランドおまかせ（12コース）',precio:155,orden:2,destacado:true,sinGluten:false,alergenos:['pescado','moluscos','crustaceos','soja','huevo','lacteos'] },
];

async function seed() {
  console.log('🌱 Creando categorías…');
  const catIds = {};
  for (const cat of CATEGORIAS) {
    const doc = await client.createOrReplace({
      _id: cat.id,
      _type: 'categoria',
      nombre: { es: cat.es, en: cat.en, eu: cat.eu, ja: cat.ja },
      slug: { _type: 'slug', current: cat.id.replace('cat-','') },
      orden: cat.orden,
    });
    catIds[cat.id] = doc._id;
    process.stdout.write('·');
  }
  console.log('\n✅ Categorías creadas');

  console.log('🍣 Creando platos…');
  for (let i = 0; i < PLATOS.length; i++) {
    const p = PLATOS[i];
    await client.create({
      _type: 'plato',
      titulo: { es: p.es, en: p.en, eu: p.eu, ja: p.ja },
      descripcion: { es: `${p.es}. Elaborado con ingredientes de primera calidad.`, en: `${p.en}. Crafted with premium ingredients.`, eu: `${p.eu}. Kalitate oneko osagaiekin.`, ja: `${p.ja}。最高品質の食材で丁寧に作られています。` },
      categoria: { _type: 'reference', _ref: p.cat },
      precio: p.precio,
      orden: p.orden,
      destacado: p.destacado ?? false,
      disponible: true,
      sinGluten: p.sinGluten ?? false,
      vegano: p.vegano ?? false,
      crudo: p.crudo ?? false,
      picante: p.picante ?? false,
      alergenos: p.alergenos ?? [],
    });
    process.stdout.write('·');
  }
  console.log(`\n✅ ${PLATOS.length} platos creados`);
  console.log('🎉 Seed completado');
}

seed().catch(console.error);
