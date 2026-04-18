import { createClient } from '@sanity/client';

const client = createClient({
  projectId: '04zchr18',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skAz0BrBqTHgFEZheMEDL9SMVwMnsMgZVNTlWP6kTvGquWBc4w4YuqBbCDiKXHzXHWDuMnVEkUb5BeCVbbIZBm5RKRd05abmcIz3uE1fvtkDyW3Z2JnAv3RrwWBJUssPX1DyrnrY1CPWZ7GmPHQiLAxgfLiDuaSh84Upkr03PAO6g15coHzk',
  useCdn: false,
});

// ─── Descripciones en voz de marca Hanami ────────────────────────────────────
// Estilo: ingrediente + origen/calidad → técnica → nota sensorial.
// Máximo dos frases. Sin adjetivos vacíos.

const DESC = {
  // SASHIMI
  'sashimi-atun':    { es: 'Ventresca de atún rojo de almadraba, capturado en la almadraba de Zahara. Cortada con yanagiba en láminas de 7 mm, servida a 4 °C sobre hielo de bambú.', en: 'Bluefin belly from the Zahara almadraba. Cut with yanagiba into 7 mm slices, served at 4 °C on bamboo ice.', eu: 'Zaharako almadraban harrapatutako atun gorriaren sabelaldea. Yanagibaz mozturik, 4 °C-tan zerbitzatua.', ja: 'ザハラのアルマドラバ産本マグロのトロ。柳刃包丁で7mm薄切り、4°Cで提供。' },
  'sashimi-salmon':  { es: 'Salmón noruego de acuicultura ecológica certificada. Madurado 24 horas en cámara a 1 °C, aceite de wasabi prensado en frío al pase.', en: 'Certified organic Norwegian salmon. Rested 24 h at 1 °C, cold-pressed wasabi oil at service.', eu: 'Norvegiako salmoi ekologikoa. 24 ordu 1 °C-tan, wasabi olioa pase unean.', ja: 'ノルウェー産有機養殖サーモン。1°Cで24時間熟成、コールドプレスわさびオイル。' },
  'sashimi-hamachi': { es: 'Pez limón de Kagoshima, seleccionado vivo en lonja. Cortado al momento contra la fibra, servido con aceite de sésamo negro y jengibre encurtido en sake.', en: 'Live-selected Kagoshima yellowtail. Cut against the grain, served with black sesame oil and sake-pickled ginger.', eu: 'Kagoshimako hamachi bizirik hautatua. Momentuan ebakita, sesamo beltzaren olio eta sake-ozpinzko jengibrearekin.', ja: '鹿児島産活ハマチ。繊維に逆らって切り、黒ごま油と酒粕漬け生姜とともに。' },
  'sashimi-vieira':  { es: 'Vieira de Galicia, categoría extra. Cruda, servida en su valva con ponzu de cítricos navarros y alga nori tostada.', en: 'Extra-grade Galician scallop. Raw in the shell, with Navarran citrus ponzu and toasted nori.', eu: 'Galiziar biszerra, extra kalitatea. Gordina maskorean, Nafarroako ponzu eta erreko noriarekin.', ja: 'ガリシア産特選ホタテ。殻に盛り、ナバラ産シトラスポン酢と焼き海苔を添えて生で。' },
  'sashimi-lubina':  { es: 'Lubina salvaje del Cantábrico, línea de mano. Madurada tres días en piel para concentrar la grasa intramuscular. Sal de Añana y aceite de oliva picual.', en: 'Wild Cantabrian sea bass, line-caught. Aged three days on the skin to concentrate intramuscular fat. Añana salt, picual olive oil.', eu: 'Kantaurriko basa-lupina, haria bidez. Azalean hiru egun helduta. Añanako gatza eta oliba olioa.', ja: 'カンタブリア産天然スズキ、一本釣り。筋肉内脂肪を凝縮させるため皮付きで3日熟成。アニャナ塩とピクアルオリーブオイル。' },
  'sashimi-mixto':   { es: 'Nueve piezas seleccionadas por el chef según el mercado de esa mañana. Atún, salmón, hamachi, vieira, erizo, lenguado, pargo, caballa y un noveno elemento sorpresa.', en: 'Nine pieces selected by the chef from that morning\'s market. Tuna, salmon, hamachi, scallop, uni, sole, snapper, mackerel and a ninth surprise element.', eu: 'Sukaldariaren goizeko merkatuko bederatzi pieza: atuna, izokina, hamachi, bizkarra, triku, lenguadoa, pargoa, berdela eta harrigarri bat.', ja: '当日の市場からシェフが選んだ9種。マグロ、サーモン、ハマチ、ホタテ、ウニ、ヒラメ、タイ、サバ、そしてサプライズ1品。' },
  'sashimi-anguila': { es: 'Anguila de río de Doñana, capturada en temporada. Ligeramente ahumada en madera de cerezo durante 4 minutos, glaseada con tare oscuro.', en: 'Doñana river eel, caught in season. Lightly smoked over cherry wood for 4 minutes, glazed with dark tare.', eu: 'Doñanako ibai aingirenea, sasoikoa. Gerezi egurrarekin 4 minutuz ahulki keatua, tare ilunekin glazeatua.', ja: 'ドニャーナ産川鰻、旬に捕獲。桜の木で4分軽く燻製、濃口たれで光沢をつけて。' },
  'sashimi-uni':     { es: 'Erizo de mar de Hokkaido, Bafun uni, grado A. Servido vivo sobre hoja de shiso morado y ralladura de limón de Sodegaura. Solo seis piezas por servicio.', en: 'Hokkaido Bafun uni, grade A. Served live on purple shiso and Sodegaura lemon zest. Only six portions per service.', eu: 'Hokkaidoko Bafun uni, A maila. Bizirik shiso morea eta limoi azalarekin. Zerbitzu bakoitzeko sei atal soilik.', ja: '北海道産バフンウニ、Aグレード。紫シソと袖ケ浦レモンの皮の上に生で提供。1サービスにつき6皿限定。' },
  'sashimi-tataki':  { es: 'Lomo de atún de almadraba sellado 6 segundos por cara en parrilla de binchotan a 380 °C. Ponzu de yuzu, cebollino y sésamo negro tostado.', en: 'Almadraba tuna loin seared 6 seconds per side on binchotan at 380 °C. Yuzu ponzu, chives and toasted black sesame.', eu: 'Almadrabako atun-bizkarraldea 380 °C-ko binchotanean 6 segundoz. Yuzu ponzu, tipula eta sesamo beltza.', ja: 'アルマドラバ産マグロの背身を備長炭で380°Cにて6秒ずつ炙る。柚子ポン酢、浅葱、黒炒りごま。' },
  'sashimi-pulpo':   { es: 'Pulpo gallego de roca, cocido sous-vide a 80 °C durante 2 horas. Enfriado en agua de mar y cortado a cuchillo. Aceite de pimentón ahumado y sal marina.', en: 'Galician rock octopus, sous-vide at 80 °C for 2 hours. Chilled in seawater, hand-cut. Smoked paprika oil and sea salt.', eu: 'Galiziar harkaitz-olagarroa, 80 °C-tan sous-vide 2 ordu. Itsas uretan hoztu eta eskuz ebaki. Paprika erreko olioa eta itsas gatza.', ja: 'ガリシア産岩タコを80°Cで2時間スービードゥ。海水で急冷し手切り。スモークパプリカオイルと海塩。' },

  // NIGIRI (selected key ones)
  'nigiri-atun':     { es: 'Atún de almadraba madurado 72 horas. Arroz Koshihikari de Niigata avinagrado con sake y umeboshi. Temperatura de servicio: 36 °C.', en: 'Almadraba tuna aged 72 hours. Niigata Koshihikari rice seasoned with sake and umeboshi. Service temperature: 36 °C.', eu: 'Almadrabako atuna 72 ordu helduta. Niigata Koshihikari arroza sake eta umeboshirekin. 36 °C-tan zerbitzatua.', ja: 'アルマドラバ産マグロ72時間熟成。新潟産コシヒカリを酒と梅干しで調味。提供温度36°C。' },
  'nigiri-salmon':   { es: 'Salmón noruego de crianza ecológica. Marcado levemente en superficie con hierro caliente. Arroz con vinagre de arroz negro y ralladura de lima.', en: 'Organic Norwegian salmon, surface-seared with a hot iron. Rice seasoned with black rice vinegar and lime zest.', eu: 'Norvegiako salmoi ekologikoa, azalean burdina beroarekin markatua. Arroza arroz-ozpin beltzarekin.', ja: 'ノルウェー産有機サーモン。熱した鉄で表面だけ焼き目。黒米酢とライムの皮のシャリ。' },
  'nigiri-wagyu':    { es: 'Wagyu A5 de la prefectura de Miyazaki, madurado en seco 21 días. Sobre arroz a 37 °C. Una pieza. Sin acompañamiento. Sin soja.', en: 'A5 Miyazaki wagyu, 21-day dry-aged. On rice at 37 °C. One piece. No condiments. No soy.', eu: 'Miyazaki A5 wagyu, 21 egun lehorrez helduta. 37 °C-ko arroz gainean. Pieza bat. Laguntzarik gabe. Sojarik gabe.', ja: '宮崎県産A5和牛、21日間ドライエイジング。37°Cのシャリの上に。1貫。薬味なし。醤油なし。' },
  'nigiri-uni-foie': { es: 'Erizo de Hokkaido y foie gras de pato de las Landas, 15 gramos de cada uno. Temperatura de servicio: los dos a 8 °C. Un encuentro entre el mar frío y la tierra cálida.', en: 'Hokkaido uni and Landes duck foie gras, 15 g each. Both served at 8 °C. A meeting between cold sea and warm earth.', eu: 'Hokkaidoko triku eta Landas-eko ahate-foie gras, bakoitzetik 15 gramo. 8 °C-tan. Itsaso hotzaren eta lur beroaren topaketa.', ja: '北海道産ウニとランド産フォアグラ、各15g。ともに8°Cで提供。冷たい海と温かい大地の出会い。' },

  // MAKI
  'maki-spicy-tuna': { es: 'Atún de almadraba, salsa sriracha de Huy Fong y mayonesa de kimchi. Envuelto en arroz vinagrizado con alga nori de Ariake. Calor que llega después.', en: 'Almadraba tuna, Huy Fong sriracha and kimchi mayo. Wrapped in Ariake nori. Heat that arrives late.', eu: 'Almadrabako atuna, sriracha eta kimchi-maionesa. Ariakeko noriarekin bilduta. Ondoren heltzen den beroa.', ja: 'アルマドラバ産マグロ、スリラチャとキムチマヨネーズ。有明産海苔で包む。遅れて来る辛さ。' },
  'maki-dragon':     { es: 'Anguila kabayaki, pepino y semillas de sésamo por dentro. Aguacate Hass de Granada en láminas por fuera. Una arquitectura vegetal sobre proteína ahumada.', en: 'Eel kabayaki, cucumber and sesame inside. Granada Hass avocado sliced outside. A vegetal architecture over smoked protein.', eu: 'Anguila kabayaki, pepino eta sesamo barruan. Hass aguakatea kanpotik. Proteina keatuaren gaineko arkitektura.', ja: '鰻蒲焼き、胡瓜、ごま。グラナダ産ハスアボカドを外に巻く。燻製タンパクの上に植物的構造。' },
  'maki-wagyu':      { es: 'Wagyu A5 flameado con soplete a 600 °C, arroz negro de Cataluña, crema de trufa negra de Soria y polvo de oro comestible. Seis piezas exactas.', en: 'A5 wagyu torched at 600 °C, Catalan black rice, Soria black truffle cream and edible gold dust. Exactly six pieces.', eu: 'A5 wagyu 600 °C-tan flameatu, Kataluniako arroz beltza, Soriako trufa beltza eta urre hauts jana. Sei pieza zehazki.', ja: 'A5和牛を600°Cのバーナーで炙り。カタルーニャ産黒米、ソリア産黒トリュフクリーム、食用金粉。正確に6貫。' },

  // ENTRANTES
  'chawanmushi':     { es: 'Flan de dashi de bonito y alga kombu, cocido en baño maría a 78 °C durante 22 minutos. Erizo de Hokkaido en superficie, trufa melanosporum de Sarrión rallada al momento.', en: 'Bonito and kombu dashi custard, bain-marie at 78 °C for 22 minutes. Hokkaido uni on top, Sarrión melanosporum truffle grated tableside.', eu: 'Bonito eta kombu dashi flana, 78 °C-tan ur-bainuan 22 minutuz. Hokkaidoko triku gainean, Sarrión-eko melanosporum trufaz errailatua.', ja: '鰹節と昆布の出汁茶碗蒸し、78°Cで22分湯煎。北海道産ウニをのせ、サリオン産メラノスポラムトリュフをテーブルで削る。' },
  'wagyu-tartare':   { es: 'Cadera de wagyu A5 picada a cuchillo, 80 gramos. Yema de huevo de corral curada en soja y mirin durante 48 horas. Caviar oscietra sobre la yema. Sin mezcla previa.', en: 'A5 wagyu rump, knife-minced, 80 g. Free-range egg yolk cured in soy and mirin for 48 h. Oscietra caviar on the yolk. Not pre-mixed.', eu: 'A5 wagyu zorrozka ebakita, 80 gramo. Arrautza-gorringoa soian 48 orduz. Osietra kabiarra gainean. Aurretik nahasi gabe.', ja: 'A5和牛のランプ肉80gを包丁でミンチ。醤油とみりんで48時間漬けた放飼い卵の黄身。黄身の上にオシェトラキャビア。事前に混ぜない。' },
  'tataki-pato':     { es: 'Pechuga de pato de las Landas IGP. Marinada 12 horas en umeboshi y mirin. Sellada 4 segundos por cara. Interior a 54 °C. Ciruela encurtida y cebollino fino.', en: 'Landes duck breast IGP. Marinated 12 h in umeboshi and mirin. Seared 4 seconds per side. Interior 54 °C. Pickled plum and fine chives.', eu: 'Landas-eko ahate-bularra IGP. 12 ordu umeboshi eta mirin marinadan. Lau segundo alde bakoitzetik. Barrualdea 54 °C. Aran ozpinatua eta tipula.', ja: 'ランドIGP鴨胸肉。梅干しとみりんで12時間漬け込み。片面4秒ずつ焼く。中心温度54°C。梅干しと細ねぎ。' },

  // COCINA CALIENTE
  'black-cod':       { es: 'Bacalao negro de Alaska, marinado 48 horas en pasta de shiro miso, sake y mirin. Glaseado a la brasa de binchotan durante 6 minutos. La grasa cede. El miso carameliza. Irreducible.', en: 'Alaskan black cod, marinated 48 h in shiro miso, sake and mirin. Glazed on binchotan for 6 minutes. The fat yields. The miso caramelises. Irreducible.', eu: 'Alaskako bacalao beltza, 48 ordu shiro miso, sake eta mirin marinadan. Binchotanean 6 minutuz glazeatua. Koipea ematen du. Misoa karamelizatzen da.', ja: 'アラスカ産銀ダラ、白味噌・酒・みりんに48時間漬け込み。備長炭で6分焼いて光沢をつける。脂がにじみ出る。味噌が焦げる。これ以上ない。' },
  'wagyu-sukiyaki':  { es: 'Wagyu A5 de Matsuzaka en caldo de soja dulce con mirin, sake y azúcar de caña. Tofu artesanal de Kioto, shungiku y shiitake de montaña. Yema de huevo de codorniz para mojar. Para dos personas.', en: 'Matsuzaka A5 wagyu in sweet soy broth with mirin, sake and cane sugar. Artisan Kyoto tofu, shungiku and mountain shiitake. Quail egg yolk for dipping. For two.', eu: 'Matsuzaka A5 wagyu soja-salda gozoan. Tofu artisaua, shungiku eta shiitake. Galipur arrautza-gorringoa husteko. Bi pertsonarentzat.', ja: '松阪産A5和牛をみりん・酒・砂糖の甘辛だしで。京都産手作り豆腐、春菊、山きのこ。うずらの卵黄につけて。2名様用。' },
  'matsuzaka':       { es: 'Costilla de buey Matsuzaka madurada 45 días en seco. Cocida sous-vide 36 horas a 52 °C y rematada en binchotan a 400 °C durante 90 segundos. Sal de Maldon. Nada más.', en: 'Matsuzaka beef rib, 45-day dry-aged. Sous-vide 36 h at 52 °C, finished on binchotan at 400 °C for 90 seconds. Maldon salt. Nothing more.', eu: 'Matsuzaka behi-saiheskia, 45 egun lehorrez helduta. Sous-vide 36 ordu 52 °C-tan, binchotanean 400 °C-tan 90 segundoz. Maldon gatza. Eta kito.', ja: '松阪牛のリブ45日間ドライエイジング。52°Cで36時間スービードゥ、備長炭400°Cで90秒仕上げ。マルドン塩のみ。それだけ。' },

  // POSTRES
  'mochi-helado':    { es: 'Mochi elaborado a mano con harina de arroz glutinoso de Akita. Rellenos: matcha de Uji, sésamo negro de Kagawa y yuzu de Kochi. Textura entre la elasticidad y la fundencia.', en: 'Hand-made mochi with Akita glutinous rice flour. Fillings: Uji matcha, Kagawa black sesame and Kochi yuzu. Texture between elasticity and dissolution.', eu: 'Eskuz egindako mochi Akitako arroz-irinarekin. Beteak: Uji matcha, Kagawa sesamo beltza eta Kochi yuzu. Elastikotasunaren eta urtzearen arteko ehundura.', ja: '秋田産もち米粉で手作りした大福。抹茶（宇治）、黒ごま（香川）、柚子（高知）の3種。弾力と溶けの間の食感。' },
  'matcha-tiramisu': { es: 'Matcha ceremonial de Kyoto Nishiki en lugar del espresso. Mascarpone de leche de vaca de raza Brown Swiss de Navarra. Cacao negro de origen único, Honduras 72 %.', en: 'Kyoto Nishiki ceremonial matcha instead of espresso. Mascarpone from Navarran Brown Swiss cows. Single-origin dark cocoa, Honduras 72 %.', eu: 'Kyoto Nishiki zeremonial matcha espresso ordez. Nafarroako Brown Swiss behien mascarpone. Jatorri bakarreko kakao beltza, Honduras 72%.', ja: '京都錦抹茶を使ったティラミス。ナバラ産ブラウンスイス牛のマスカルポーネ。洗練シングルオリジンのホンジュラス産72%ダークカカオ。' },
  'yokan':           { es: 'Yokan de azuki Tokachi de Hokkaido y fresa de Navarra de temporada. Cocinado a fuego lento durante 4 horas. Textura compacta, sabor mineral. Un postre que no pide perdón.', en: 'Hokkaido Tokachi azuki and seasonal Navarran strawberry yokan. Slow-cooked 4 hours. Compact texture, mineral flavour. A dessert that does not apologise.', eu: 'Hokkaidoko Tokachi azuki eta Nafarroako saisoiko marrubi yokan. Lau ordu su txikian. Ehundura trinkoa, zapore minerala. Barkamena eskatzen ez duen postrea.', ja: '北海道十勝産小豆とナバラ産旬のいちごの羊羹。4時間煮込む。締まった食感、ミネラルの風味。謝らないデザート。' },

  // OMAKASE
  'omakase-8':       { es: 'Ocho momentos diseñados por el chef esa mañana. Sin carta, sin elección. La confianza como punto de partida. Precio fijo, producto ilimitado. Duración estimada: 2 horas 15 minutos.', en: 'Eight moments designed by the chef that morning. No menu, no choice. Trust as the starting point. Fixed price, unlimited produce. Estimated duration: 2 hours 15 minutes.', eu: 'Sukaldariaren goizeko zortzi une. Ez karta, ez aukera. Konfiantza abiapuntu gisa. Prezio finkoa, produktu mugagabea. Iraupena: 2 ordu 15 minutu.', ja: 'その朝シェフがデザインした8つの瞬間。メニューなし、選択なし。信頼から始まる。定額制、素材は無制限。所要時間約2時間15分。' },
  'omakase-12':      { es: 'Doce pasos. El menú más extenso de Hanami. Caviar, wagyu, erizo, langostino vivo, foie, trufa y lo que el mercado depare. Maridaje de sake opcional (+45 €). Solo cuatro mesas por servicio.', en: 'Twelve courses. Hanami\'s most extensive menu. Caviar, wagyu, uni, live prawn, foie, truffle and whatever the market offers. Optional sake pairing (+45 €). Only four tables per service.', eu: 'Hamabi urrats. Hanamiako menu zabalena. Kabiarra, wagyu, triku, ganbara bizia, foie, trufak eta merkatu eskaintza. Sake maridaia aukerean (+45 €). Lau mahai zerbitzu bakoitzeko.', ja: '12コース。花見で最も充実したメニュー。キャビア、和牛、ウニ、活海老、フォアグラ、トリュフ、その日の市場の恵み。日本酒ペアリングはオプション（+45€）。1サービス4テーブル限定。' },
};

// Helper to get description by lookup key or generate brand-voice generic
function desc(key, es_title) {
  if (DESC[key]) return DESC[key];
  return {
    es: `${es_title}. Elaborado con producto de primera calidad, seleccionado esa mañana en el mercado.`,
    en: `${es_title}. Crafted with premium ingredients selected that morning at market.`,
    eu: `${es_title}. Egun horretan merkatuan hautatutako lehenengo mailako produktuekin.`,
    ja: `${es_title}。その朝市場で選ばれた最高品質の食材で丁寧に作られています。`,
  };
}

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
  // SASHIMI
  { cat:'cat-sashimi', descKey:'sashimi-atun',    es:'Sashimi de atún rojo',        en:'Bluefin tuna sashimi',        eu:'Atun gorriko sashimia',       ja:'本マグロ刺身',    precio:24,  orden:1,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-sashimi', descKey:'sashimi-salmon',  es:'Sashimi de salmón',           en:'Salmon sashimi',              eu:'Izokinen sashimia',           ja:'サーモン刺身',   precio:18,  orden:2,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-sashimi', descKey:'sashimi-hamachi', es:'Sashimi de hamachi',          en:'Yellowtail sashimi',          eu:'Hamachi sashimia',            ja:'ハマチ刺身',     precio:20,  orden:3,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-sashimi', descKey:'sashimi-vieira',  es:'Sashimi de vieira',           en:'Scallop sashimi',             eu:'Bizkarra sashimia',           ja:'ホタテ刺身',     precio:22,  orden:4,  crudo:true, sinGluten:true, alergenos:['moluscos'] },
  { cat:'cat-sashimi', descKey:'sashimi-lubina',  es:'Sashimi de lubina salvaje',   en:'Wild sea bass sashimi',       eu:'Lupina sashimia',             ja:'スズキ刺身',     precio:19,  orden:5,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-sashimi', descKey:'sashimi-mixto',   es:'Sashimi mixto (9 piezas)',    en:'Mixed sashimi (9 pcs)',        eu:'Sashimi mistoa (9 pieza)',     ja:'盛り合わせ刺身', precio:32,  orden:6,  crudo:true, sinGluten:true, destacado:true, alergenos:['pescado','moluscos'] },
  { cat:'cat-sashimi', descKey:'sashimi-anguila', es:'Sashimi de anguila ahumada',  en:'Smoked eel sashimi',          eu:'Aingirenaren sashimia',       ja:'鰻刺身',         precio:21,  orden:7,  crudo:false,sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-sashimi', descKey:'sashimi-uni',     es:'Sashimi de erizo Hokkaido',   en:'Hokkaido uni sashimi',        eu:'Hokkaidoko triku sashimia',   ja:'ウニ刺身',       precio:28,  orden:8,  crudo:true, sinGluten:true, alergenos:['moluscos'] },
  { cat:'cat-sashimi', descKey:'sashimi-tataki',  es:'Tataki de atún de almadraba', en:'Almadraba tuna tataki',       eu:'Almadrabako atun tatakia',    ja:'マグロたたき',   precio:22,  orden:9,  crudo:true, sinGluten:true, alergenos:['pescado','soja'] },
  { cat:'cat-sashimi', descKey:'sashimi-pulpo',   es:'Sashimi de pulpo gallego',    en:'Galician octopus sashimi',    eu:'Olagarro sashimia',           ja:'タコ刺身',       precio:17,  orden:10, crudo:false,sinGluten:true, alergenos:['moluscos'] },
  // NIGIRI
  { cat:'cat-nigiri', descKey:'nigiri-atun',     es:'Nigiri de atún rojo',          en:'Bluefin tuna nigiri',         eu:'Atun gorriaren nigiria',      ja:'マグロ握り',     precio:6,   orden:1,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-nigiri', descKey:'nigiri-salmon',   es:'Nigiri de salmón',             en:'Salmon nigiri',               eu:'Izokinen nigiria',            ja:'サーモン握り',   precio:5,   orden:2,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-nigiri', descKey:'nigiri-atun',     es:'Nigiri de hamachi',            en:'Yellowtail nigiri',           eu:'Hamachi nigiria',             ja:'ハマチ握り',     precio:6,   orden:3,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-nigiri', descKey:'nigiri-wagyu',    es:'Nigiri de wagyu A5',           en:'Wagyu A5 nigiri',             eu:'Wagyu A5 nigiria',            ja:'和牛A5握り',     precio:16,  orden:4,  sinGluten:true, destacado:true, alergenos:[] },
  { cat:'cat-nigiri', descKey:'nigiri-atun',     es:'Nigiri de vieira',             en:'Scallop nigiri',              eu:'Bizkarra nigiria',            ja:'ホタテ握り',     precio:7,   orden:5,  crudo:true, sinGluten:true, alergenos:['moluscos'] },
  { cat:'cat-nigiri', descKey:'nigiri-uni-foie', es:'Nigiri de erizo con foie',     en:'Sea urchin & foie nigiri',    eu:'Triku eta foie nigiria',      ja:'ウニフォアグラ握り',precio:18,orden:6,crudo:true, sinGluten:true, destacado:true, alergenos:['moluscos'] },
  { cat:'cat-nigiri', descKey:'nigiri-atun',     es:'Nigiri de langostino tigre',   en:'Tiger prawn nigiri',          eu:'Ganbaren nigiria',            ja:'エビ握り',       precio:5.5, orden:7,  sinGluten:true, alergenos:['crustaceos'] },
  { cat:'cat-nigiri', descKey:'nigiri-salmon',   es:'Nigiri de pez mantequilla',    en:'Butterfish nigiri',           eu:'Gurin arrainaren nigiria',    ja:'バター魚握り',   precio:7,   orden:8,  crudo:true, sinGluten:true, alergenos:['pescado'] },
  { cat:'cat-nigiri', descKey:'nigiri-salmon',   es:'Nigiri de anguila kabayaki',   en:'Eel kabayaki nigiri',         eu:'Aingirenaren nigiria',        ja:'鰻握り',         precio:7,   orden:9,  sinGluten:false,alergenos:['pescado','soja'] },
  { cat:'cat-nigiri', descKey:'nigiri-salmon',   es:'Nigiri de tamago dashimaki',   en:'Dashimaki egg nigiri',        eu:'Arrautza nigiria',            ja:'玉子握り',       precio:4,   orden:10, sinGluten:true, alergenos:['huevo'] },
  { cat:'cat-nigiri', descKey:'nigiri-salmon',   es:'Nigiri de tofu sellado (v)',   en:'Seared tofu nigiri (v)',       eu:'Tofu nigiria (b)',            ja:'焼き豆腐握り',   precio:4.5, orden:11, sinGluten:true, vegano:true, alergenos:['soja'] },
  { cat:'cat-nigiri', descKey:'omakase-8',       es:'Selección 8 nigiris del chef', en:"Chef's 8-piece nigiri",       eu:'Sukaldariaren 8 nigiria',     ja:'シェフのにぎり8貫',precio:38,orden:12, crudo:true, sinGluten:true, destacado:true, alergenos:['pescado','moluscos'] },
  // MAKI
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'California roll',              en:'California roll',             eu:'California roll-a',           ja:'カリフォルニアロール',precio:14,orden:1,alergenos:['crustaceos','soja','sesamo'] },
  { cat:'cat-maki', descKey:'maki-spicy-tuna',   es:'Spicy tuna roll',             en:'Spicy tuna roll',             eu:'Spicy tuna roll-a',           ja:'スパイシーツナロール',precio:15,orden:2,crudo:true,picante:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', descKey:'maki-dragon',       es:'Dragon roll',                 en:'Dragon roll',                 eu:'Dragon roll-a',               ja:'ドラゴンロール',precio:18,orden:3,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Rainbow roll',                en:'Rainbow roll',                eu:'Rainbow roll-a',              ja:'レインボーロール',precio:20,orden:4,crudo:true,alergenos:['pescado','crustaceos','soja','sesamo'] },
  { cat:'cat-maki', descKey:'maki-wagyu',        es:'Maki de wagyu flameado',      en:'Flamed wagyu maki',           eu:'Wagyu errea makia',           ja:'炙り和牛巻き',  precio:22,orden:5,destacado:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Futomaki vegano',             en:'Vegan futomaki',              eu:'Futomaki beganoa',            ja:'野菜太巻き',    precio:12,orden:6,vegano:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Hosomaki de pepino (v)',       en:'Cucumber hosomaki (v)',        eu:'Pepino hosomakia (b)',         ja:'きゅうり細巻き',precio:8,orden:7,vegano:true,sinGluten:true,alergenos:['soja','sesamo'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Spider roll',                 en:'Spider roll',                 eu:'Spider roll-a',               ja:'スパイダーロール',precio:19,orden:8,alergenos:['crustaceos','soja','sesamo','gluten'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Tempura roll de langostino',  en:'Prawn tempura roll',          eu:'Ganbaren tempura roll-a',     ja:'エビ天ぷらロール',precio:16,orden:9,alergenos:['crustaceos','gluten','soja','sesamo'] },
  { cat:'cat-maki', descKey:'nigiri-atun',       es:'Maki de erizo con trufa',     en:'Uni & truffle maki',          eu:'Triku eta trufazko makia',    ja:'ウニとトリュフの巻き',precio:28,orden:10,crudo:true,destacado:true,alergenos:['moluscos','soja','sesamo'] },
  // TEMAKI
  { cat:'cat-temaki', descKey:'maki-spicy-tuna', es:'Temaki de atún picante',      en:'Spicy tuna temaki',           eu:'Atun pikante temakia',        ja:'スパイシーツナ手巻き',precio:9,orden:1,crudo:true,picante:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', descKey:'nigiri-salmon',   es:'Temaki de salmón',            en:'Salmon temaki',               eu:'Izokinen temakia',            ja:'サーモン手巻き',precio:8,orden:2,crudo:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', descKey:'nigiri-atun',     es:'Temaki de langostino',        en:'Prawn temaki',                eu:'Ganbaren temakia',            ja:'エビ手巻き',    precio:8.5,orden:3,alergenos:['crustaceos','soja','sesamo'] },
  { cat:'cat-temaki', descKey:'nigiri-atun',     es:'Temaki de aguacate (v)',       en:'Avocado temaki (v)',           eu:'Ahuakatezko temakia (b)',     ja:'アボカド手巻き',precio:7,orden:4,vegano:true,sinGluten:true,alergenos:['soja','sesamo'] },
  { cat:'cat-temaki', descKey:'nigiri-uni-foie', es:'Temaki de atún & foie',       en:'Tuna & foie temaki',          eu:'Atun eta foie temakia',       ja:'マグロとフォアグラ手巻き',precio:16,orden:5,crudo:true,destacado:true,alergenos:['pescado','soja','sesamo'] },
  { cat:'cat-temaki', descKey:'sashimi-uni',     es:'Temaki de uni & ikura',       en:'Uni & ikura temaki',          eu:'Uni eta ikura temakia',       ja:'ウニいくら手巻き',precio:18,orden:6,crudo:true,alergenos:['moluscos','pescado','soja','sesamo'] },
  // ENTRANTES
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Edamame',                     en:'Edamame',                     eu:'Edamame',                     ja:'枝豆',          precio:5,   orden:1,  vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Edamame picante',             en:'Spicy edamame',               eu:'Edamame pikantea',            ja:'辛い枝豆',       precio:5.5, orden:2,  vegano:true,sinGluten:true,picante:true,alergenos:['soja'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Gyoza de cerdo ibérico (5)',  en:'Iberian pork gyoza (5)',       eu:'Txerri iberiar gyoza (5)',     ja:'イベリコ豚餃子', precio:9,   orden:3,  alergenos:['gluten','soja'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Karaage de pollo',            en:'Chicken karaage',             eu:'Oilasko karaagea',            ja:'鶏から揚げ',     precio:12,  orden:4,  alergenos:['gluten','soja','sesamo'] },
  { cat:'cat-entrantes', descKey:'chawanmushi',  es:'Chawanmushi de erizo',        en:'Sea urchin chawanmushi',      eu:'Uni chawanmushia',            ja:'ウニ茶碗蒸し',   precio:18,  orden:5,  sinGluten:true,destacado:true,alergenos:['huevo','moluscos'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Ostras Gillardeau (2)',        en:'Gillardeau oysters (2)',       eu:'Gillardeau ostrak (2)',        ja:'ギラルドオイスター',precio:16,orden:6,crudo:true,sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-entrantes', descKey:'wagyu-tartare',es:'Tartare de wagyu A5',         en:'A5 wagyu tartare',            eu:'Wagyu A5 tartarea',           ja:'和牛A5タルタル', precio:22,  orden:7,  crudo:true,sinGluten:true,destacado:true,alergenos:['huevo'] },
  { cat:'cat-entrantes', descKey:'sashimi-hamachi',es:'Carpaccio de hamachi & yuzu',en:'Hamachi carpaccio & yuzu',  eu:'Hamachi carpaccioa & yuzua',  ja:'ハマチカルパッチョ',precio:19,orden:8,crudo:true,sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Takoyaki de pulpo (6)',        en:'Octopus takoyaki (6)',         eu:'Takoyakia (6)',               ja:'たこ焼き',       precio:11,  orden:9,  alergenos:['gluten','huevo','moluscos'] },
  { cat:'cat-entrantes', descKey:'tataki-pato',  es:'Tataki de pato & ciruela',    en:'Duck tataki & plum',          eu:'Ahate tataki eta arana',      ja:'鴨のたたきと梅', precio:21,  orden:10, sinGluten:true,alergenos:[] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Sopa miso dashi',             en:'Dashi miso soup',             eu:'Dashi miso zopa',             ja:'出汁味噌汁',     precio:4,   orden:11, vegano:true,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-entrantes', descKey:'nigiri-atun',  es:'Bao de cerdo ibérico',        en:'Iberian pork bao',            eu:'Txerri iberiar baoa',         ja:'イベリコ豚バオ', precio:13,  orden:12, alergenos:['gluten','soja'] },
  // COCINA CALIENTE
  { cat:'cat-caliente', descKey:'black-cod',     es:'Black cod con miso blanco',   en:'Black cod with white miso',   eu:'Black cod miso zuriarekin',   ja:'銀ダラ西京焼き', precio:28,  orden:1,  sinGluten:true,destacado:true,alergenos:['pescado','soja'] },
  { cat:'cat-caliente', descKey:'wagyu-sukiyaki',es:'Wagyu sukiyaki (2 pax)',       en:'Wagyu sukiyaki (2 pax)',       eu:'Wagyu sukiyakia (2 pax)',     ja:'和牛すき焼き',  precio:38,  orden:2,  destacado:true,alergenos:['soja','huevo'] },
  { cat:'cat-caliente', descKey:'matsuzaka',     es:'Chuletón Matsuzaka 45 días',  en:'Matsuzaka rib 45-day aged',   eu:'Matsuzaka txuleta 45 egun',   ja:'松阪牛熟成リブ', precio:68,  orden:3,  sinGluten:true,destacado:true,alergenos:[] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Lubina en caldo dashi',       en:'Sea bass in dashi broth',     eu:'Lupina dashi saldoan',        ja:'鱸の出汁煮',    precio:24,  orden:4,  sinGluten:true,alergenos:['pescado'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Pollo teriyaki',              en:'Chicken teriyaki',            eu:'Oilasko teriyakia',           ja:'鶏テリヤキ',    precio:18,  orden:5,  sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Gambas con mantequilla miso', en:'Prawns with miso butter',     eu:'Gambak miso gurinarekin',     ja:'海老の味噌バター焼き',precio:21,orden:6,sinGluten:true,alergenos:['crustaceos','soja','lacteos'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Pato con salsa ponzu',        en:'Duck with ponzu sauce',       eu:'Ahatea ponzu saltsarekin',    ja:'鴨のポン酢焼き', precio:26,  orden:7,  sinGluten:true,alergenos:['soja','moluscos'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Anguila kabayaki',            en:'Eel kabayaki',                eu:'Aingirenaren kabayaki',       ja:'鰻の蒲焼き',    precio:24,  orden:8,  alergenos:['pescado','soja'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Shabu-shabu de wagyu (2 pax)',en:'Wagyu shabu-shabu (2 pax)',   eu:'Wagyu shabu-shabu (2 pax)',   ja:'和牛しゃぶしゃぶ',precio:55,orden:9,sinGluten:true,alergenos:['soja'] },
  { cat:'cat-caliente', descKey:'nigiri-atun',   es:'Rape con dashi y trufa',      en:'Monkfish with dashi & truffle',eu:'Sapo-arraina dashi eta trufa',ja:'アンコウのだし煮トリュフ',precio:30,orden:10,sinGluten:true,alergenos:['pescado'] },
  // YAKITORI
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Yakitori pollo tare',         en:'Chicken yakitori tare',       eu:'Oilasko yakitoria tare',      ja:'鶏焼き鳥（たれ）',precio:4.5,orden:1,alergenos:['soja'] },
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Yakitori pollo shio',         en:'Chicken yakitori shio',       eu:'Oilasko yakitoria shio',      ja:'鶏焼き鳥（塩）',precio:4.5,orden:2,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', descKey:'nigiri-wagyu',  es:'Wagyu robata shio',           en:'Wagyu robata shio',           eu:'Wagyu robata shio',           ja:'和牛炉端焼き',  precio:14,  orden:3,  sinGluten:true,destacado:true,alergenos:[] },
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Vieiras a la brasa',          en:'Grilled scallops',            eu:'Erretako biserrak',           ja:'帆立の炭火焼き', precio:12,  orden:4,  sinGluten:true,alergenos:['moluscos'] },
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Enoki con bacon',             en:'Enoki with bacon',            eu:'Enoki txerriki urrakin',      ja:'えのき豚巻き',  precio:5,   orden:5,  alergenos:['soja'] },
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Pimiento shishito',           en:'Shishito pepper',             eu:'Shishito piperra',            ja:'獅子唐焼き',    precio:4,   orden:6,  vegano:true,sinGluten:true,alergenos:[] },
  { cat:'cat-yakitori', descKey:'nigiri-atun',   es:'Espárragos & sésamo',         en:'Asparagus & sesame',          eu:'Azenarioak eta sesamoa',      ja:'アスパラのごま焼き',precio:5,orden:7,vegano:true,sinGluten:true,alergenos:['sesamo'] },
  // UDON & RAMEN
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Ramen tonkotsu',              en:'Tonkotsu ramen',              eu:'Tonkotsu ramen-a',            ja:'豚骨ラーメン',  precio:16,  orden:1,  alergenos:['gluten','soja','huevo'] },
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Ramen shoyu',                 en:'Shoyu ramen',                 eu:'Shoyu ramen-a',               ja:'醤油ラーメン',  precio:15,  orden:2,  alergenos:['gluten','soja'] },
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Udon wagyu',                  en:'Wagyu udon',                  eu:'Wagyu udon-a',                ja:'和牛うどん',    precio:24,  orden:3,  destacado:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Udon kake (v)',                en:'Kake udon (v)',                eu:'Kake udon-a (b)',             ja:'かけうどん',    precio:11,  orden:4,  vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Ramen vegano (v)',             en:'Vegan ramen (v)',              eu:'Ramen beganoa (b)',           ja:'ビーガンラーメン',precio:13,orden:5,vegano:true,alergenos:['gluten','soja'] },
  { cat:'cat-udon', descKey:'nigiri-atun',       es:'Soba de trigo sarraceno',     en:'Buckwheat soba',              eu:'Soba',                        ja:'蕎麦',          precio:14,  orden:6,  alergenos:['gluten','pescado','soja'] },
  // TEMPURA
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura mixta (6 piezas)',    en:'Mixed tempura (6 pcs)',        eu:'Tempura mistoa (6 pieza)',     ja:'天ぷら盛り合わせ',precio:18,orden:1,alergenos:['gluten','huevo','crustaceos','pescado'] },
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura de langostinos (4)',  en:'Prawn tempura (4 pcs)',        eu:'Ganbaren tempura (4)',         ja:'エビ天ぷら',    precio:16,  orden:2,  alergenos:['gluten','huevo','crustaceos'] },
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura de verduras (v)',      en:'Vegetable tempura (v)',        eu:'Barazkien tempura (b)',        ja:'野菜天ぷら',    precio:12,  orden:3,  vegano:true,alergenos:['gluten','huevo'] },
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura de bogavante',        en:'Lobster tempura',             eu:'Otarrainen tempura',          ja:'ロブスター天ぷら',precio:28,orden:4,alergenos:['gluten','huevo','crustaceos'] },
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura de uni (2 piezas)',   en:'Uni tempura (2 pcs)',          eu:'Uni tempura (2 ale)',          ja:'ウニ天ぷら',    precio:20,  orden:5,  alergenos:['gluten','huevo','moluscos'] },
  { cat:'cat-tempura', descKey:'nigiri-atun',    es:'Tempura de wagyu & foie',     en:'Wagyu & foie tempura',         eu:'Wagyu eta foie tempura',      ja:'和牛フォアグラ天ぷら',precio:32,orden:6,destacado:true,alergenos:['gluten','huevo'] },
  // ENSALADAS
  { cat:'cat-ensaladas', descKey:'sashimi-hamachi',es:'Ensalada ponzu & salmón',  en:'Ponzu salmon salad',          eu:'Ponzu eta salmoi entsalada',  ja:'ポン酢サーモンサラダ',precio:14,orden:1,sinGluten:true,crudo:true,alergenos:['pescado','soja','moluscos'] },
  { cat:'cat-ensaladas', descKey:'nigiri-atun',  es:'Ensalada de wakame (v)',       en:'Wakame salad (v)',             eu:'Wakame entsalada (b)',         ja:'わかめサラダ',   precio:8,   orden:2,  vegano:true,sinGluten:true,alergenos:['sesamo'] },
  { cat:'cat-ensaladas', descKey:'nigiri-atun',  es:'Ensalada de gambas & aguacate',en:'Prawn & avocado salad',      eu:'Ganbak eta ahuakatezko ents.',ja:'エビアボカドサラダ',precio:15,orden:3,sinGluten:true,alergenos:['crustaceos','huevo'] },
  { cat:'cat-ensaladas', descKey:'nigiri-atun',  es:'Ensalada de edamame & tofu (v)',en:'Edamame & tofu salad (v)',  eu:'Edamame eta tofu ents. (b)',  ja:'枝豆豆腐サラダ', precio:10,  orden:4,  vegano:true,sinGluten:true,alergenos:['soja'] },
  // POSTRES
  { cat:'cat-postres', descKey:'mochi-helado',   es:'Mochi de helado (3)',          en:'Ice cream mochi (3)',          eu:'Izozki mochi (3)',            ja:'アイス大福',    precio:9,   orden:1,  sinGluten:true,alergenos:['lacteos'] },
  { cat:'cat-postres', descKey:'matcha-tiramisu',es:'Matcha tiramisú',             en:'Matcha tiramisú',             eu:'Matcha tiramisua',            ja:'抹茶ティラミス', precio:9,   orden:2,  alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', descKey:'yokan',          es:'Yokan de azuki & fresa',       en:'Azuki & strawberry yokan',    eu:'Azuki eta marrubi yokan-a',   ja:'いちごと小豆羊羹',precio:7,orden:3,vegano:true,sinGluten:true,alergenos:[] },
  { cat:'cat-postres', descKey:'nigiri-atun',    es:'Helado de sésamo negro',      en:'Black sesame ice cream',      eu:'Sesamo beltza izozkie',       ja:'黒ごまアイス',   precio:7,   orden:4,  sinGluten:true,alergenos:['lacteos','sesamo'] },
  { cat:'cat-postres', descKey:'nigiri-atun',    es:'Tarta de queso japonesa',     en:'Japanese cheesecake',         eu:'Japoniar gazta tarta',        ja:'日本のチーズケーキ',precio:8,orden:5,alergenos:['gluten','huevo','lacteos'] },
  { cat:'cat-postres', descKey:'nigiri-atun',    es:'Dorayaki de anko',            en:'Anko dorayaki',               eu:'Anko dorayakia',              ja:'どら焼き',       precio:7,   orden:6,  alergenos:['gluten','huevo'] },
  // OMAKASE
  { cat:'cat-omakase', descKey:'omakase-8',      es:'Menú Omakase Hanami (8 pasos)',en:'Hanami Omakase (8 courses)', eu:'Hanami Omakase (8 urrats)',   ja:'花見おまかせ（8コース）',precio:95,orden:1,destacado:true,alergenos:['pescado','moluscos','crustaceos','soja','huevo'] },
  { cat:'cat-omakase', descKey:'omakase-12',     es:'Gran Menú Omakase (12 pasos)',en:'Grand Omakase (12 courses)',  eu:'Omakase Menu Handia (12 urr.)',ja:'グランドおまかせ（12コース）',precio:155,orden:2,destacado:true,alergenos:['pescado','moluscos','crustaceos','soja','huevo','lacteos'] },
];

async function deleteAll() {
  const docs = await client.fetch(`*[_type in ["plato","categoria"]]{ _id }`);
  if (docs.length === 0) return;
  const tx = client.transaction();
  docs.forEach(d => tx.delete(d._id));
  await tx.commit();
  console.log(`🗑  Eliminados ${docs.length} documentos previos`);
}

async function seed() {
  await deleteAll();

  console.log('🌱 Creando categorías…');
  for (const cat of CATEGORIAS) {
    await client.createOrReplace({
      _id: cat.id, _type: 'categoria',
      nombre: { es: cat.es, en: cat.en, eu: cat.eu, ja: cat.ja },
      slug: { _type: 'slug', current: cat.id.replace('cat-','') },
      orden: cat.orden,
    });
    process.stdout.write('·');
  }

  console.log('\n🍣 Creando platos…');
  let count = 0;
  for (const p of PLATOS) {
    const d = desc(p.descKey, p.es);
    await client.create({
      _type: 'plato',
      titulo:      { es: p.es, en: p.en, eu: p.eu, ja: p.ja },
      descripcion: d,
      categoria:   { _type: 'reference', _ref: p.cat },
      precio: p.precio, orden: p.orden,
      destacado: p.destacado ?? false,
      disponible: true,
      sinGluten: p.sinGluten ?? false,
      vegano:    p.vegano    ?? false,
      crudo:     p.crudo     ?? false,
      picante:   p.picante   ?? false,
      alergenos: p.alergenos ?? [],
    });
    count++;
    process.stdout.write('·');
  }
  console.log(`\n✅ ${count} platos con descripciones profesionales`);
  console.log('🎉 Seed completado');
}

seed().catch(console.error);
