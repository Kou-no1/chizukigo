/* 国土地理院の原図を目視照合した学習用拡大略図。 */
const SYMBOLS = [
  {
    "id": "school",
    "lv": 1,
    "cat": "shisetsu",
    "name": "小・中学校",
    "yomi": "しょう・ちゅうがっこう",
    "svg": "<path d=\"M50 17V30 M18 31H82 M29 32L74 76 M71 32L26 76\" stroke-width=\"10\"/>",
    "desc": "学ぶ場所を表す「文」を図案化した記号。小学校と中学校に使われる。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/school.webp",
    "artReady": false
  },
  {
    "id": "hospital",
    "lv": 1,
    "cat": "shisetsu",
    "name": "病院",
    "yomi": "びょういん",
    "svg": "<path d=\"M20 18H80V56L50 81 20 56Z\" stroke-width=\"6\"/><path d=\"M50 29V65 M33 47H67\" stroke-width=\"9\"/>",
    "desc": "盾のような形に十字。昔の陸軍衛生隊の印をもとにしている。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/hospital.webp",
    "artReady": false
  },
  {
    "id": "post",
    "lv": 1,
    "cat": "shisetsu",
    "name": "郵便局",
    "yomi": "ゆうびんきょく",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\" stroke-width=\"9\"/><path d=\"M23 33H77 M15 49H85 M50 50V85\" stroke-width=\"9\"/>",
    "desc": "昔の逓信省の頭文字をもとにした郵便記号を、円で囲んだ形。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/post.webp",
    "artReady": false
  },
  {
    "id": "shrine",
    "lv": 1,
    "cat": "meijirushi",
    "name": "神社",
    "yomi": "じんじゃ",
    "svg": "<path d=\"M10 20H90 M18 41H82 M25 20V83 M75 20V83\" stroke-width=\"8\"/>",
    "desc": "入り口にある「鳥居（とりい）」の形から。",
    "confuse": [
      "temple"
    ],
    "historical": false,
    "art": "assets/illustrations/shrine.webp",
    "artReady": false
  },
  {
    "id": "temple",
    "lv": 1,
    "cat": "meijirushi",
    "name": "寺院",
    "yomi": "じいん",
    "svg": "<path d=\"M20 20H50V80H80 M20 80V50H80V20\" stroke-width=\"10\"/>",
    "desc": "仏教の吉祥印である、まんじ（卍）を表している。",
    "confuse": [
      "shrine"
    ],
    "historical": false,
    "art": "assets/illustrations/temple.webp",
    "artReady": false
  },
  {
    "id": "rice",
    "lv": 1,
    "cat": "tochi",
    "name": "田",
    "yomi": "た",
    "svg": "<path d=\"M40 32V68 M60 32V68\" stroke-width=\"5\"/>",
    "desc": "稲を刈り取ったあとの形を表す二本の線。通常の地形図では青色。",
    "confuse": [
      "field"
    ],
    "historical": false,
    "art": "assets/illustrations/rice.webp",
    "artReady": false
  },
  {
    "id": "field",
    "lv": 1,
    "cat": "tochi",
    "name": "畑",
    "yomi": "はたけ",
    "svg": "<path d=\"M30 41L50 61 70 41\" stroke-width=\"5\"/>",
    "desc": "種から出た二枚の葉を表した、Vのような形。",
    "confuse": [
      "rice"
    ],
    "historical": false,
    "art": "assets/illustrations/field.webp",
    "artReady": false
  },
  {
    "id": "factory",
    "lv": 1,
    "cat": "shisetsu",
    "name": "工場",
    "yomi": "こうじょう",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"23\"/><path d=\"M50 19V27 M50 73V81 M19 50H27 M73 50H81 M28 28L34 34 M66 66L72 72 M28 72L34 66 M66 34L72 28\"/>",
    "desc": "機械の歯車が由来。2万5千分1地形図では平成25年図式で廃止された昔の記号。",
    "confuse": [],
    "historical": true,
    "art": "assets/illustrations/factory.webp",
    "artReady": false
  },
  {
    "id": "fire",
    "lv": 1,
    "cat": "shisetsu",
    "name": "消防署",
    "yomi": "しょうぼうしょ",
    "svg": "<path d=\"M15 20A35 35 0 0 0 85 20 M50 55V88\" stroke-width=\"9\"/>",
    "desc": "昔の消防道具、さすまたを図案化している。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/fire.webp",
    "artReady": false
  },
  {
    "id": "koban",
    "lv": 1,
    "cat": "shisetsu",
    "name": "交番",
    "yomi": "こうばん",
    "svg": "<path d=\"M30 12L70 88 M70 12L30 88\" stroke-width=\"10\"/>",
    "desc": "警察官の「警棒（けいぼう）」を2本組み合わせた形。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/koban.webp",
    "artReady": false
  },
  {
    "id": "library",
    "lv": 1,
    "cat": "shisetsu",
    "name": "図書館",
    "yomi": "としょかん",
    "svg": "<path d=\"M10 27Q29 10 47 23Q64 7 82 18L93 77Q73 68 56 84Q37 73 22 88Z M47 23L56 84\" stroke-width=\"6\"/>",
    "desc": "「開いた本」の形がもとになっている。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/library.webp",
    "artReady": false
  },
  {
    "id": "cityhall",
    "lv": 1,
    "cat": "shisetsu",
    "name": "市役所",
    "yomi": "しやくしょ",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"37\" stroke-width=\"8\"/><circle cx=\"50\" cy=\"50\" r=\"22\" stroke-width=\"4\"/>",
    "desc": "二重丸。○の役場（やくば）と区別する。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/cityhall.webp",
    "artReady": false
  },
  {
    "id": "townhall",
    "lv": 2,
    "cat": "shisetsu",
    "name": "町村役場",
    "yomi": "ちょうそんやくば",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\" stroke-width=\"8\"/>",
    "desc": "「○」の形。市役所（◎）と区別する。",
    "confuse": [
      "orchard",
      "broadleaf"
    ],
    "historical": false,
    "art": "assets/illustrations/townhall.webp",
    "artReady": false
  },
  {
    "id": "police",
    "lv": 2,
    "cat": "shisetsu",
    "name": "警察署",
    "yomi": "けいさつしょ",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\" stroke-width=\"8\"/><path d=\"M25 25L75 75 M75 25L25 75\" stroke-width=\"10\"/>",
    "desc": "警棒の「×」を丸で囲んだ形。交番との違いに注意。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/police.webp",
    "artReady": false
  },
  {
    "id": "museum",
    "lv": 2,
    "cat": "shisetsu",
    "name": "博物館",
    "yomi": "はくぶつかん",
    "svg": "<path d=\"M6 35L50 12 94 35 M14 35H86 M22 35V81 M41 35V81 M59 35V81 M78 35V81 M10 81H90\" stroke-width=\"7\"/>",
    "desc": "国立博物館の建物（入り口）がモデル。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/museum.webp",
    "artReady": false
  },
  {
    "id": "eldercare",
    "lv": 2,
    "cat": "shisetsu",
    "name": "老人ホーム",
    "yomi": "ろうじんホーム",
    "svg": "<path d=\"M8 40L50 12 92 40 M22 32V83 M78 32V83 M8 83H92 M50 83V43C50 34 37 34 37 43\" stroke-width=\"7\"/>",
    "desc": "家（ホーム）の中に「杖（つえ）」。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/eldercare.webp",
    "artReady": false
  },
  {
    "id": "powerplant",
    "lv": 2,
    "cat": "shisetsu",
    "name": "発電所等",
    "yomi": "はつでんしょなど",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"24\" stroke-width=\"8\"/><path d=\"M50 11V24 M23 23L33 33 M67 33L77 23 M23 77L33 67 M67 67L77 77 M50 76V89 M10 50H24 M76 50H90V12 M24 50H10V88\" stroke-width=\"8\"/>",
    "desc": "発電所や変電所を示す。歯車と電気回路を組み合わせた形。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/powerplant.webp",
    "artReady": false
  },
  {
    "id": "port",
    "lv": 2,
    "cat": "shisetsu",
    "name": "港湾",
    "yomi": "こうわん",
    "svg": "<circle cx=\"50\" cy=\"16\" r=\"9\" stroke-width=\"4\"/><path d=\"M50 25V86 M34 38H66 M15 69Q27 88 50 88Q73 88 85 69 M15 69H27 M15 69V81 M85 69H73 M85 69V81\" stroke-width=\"4\"/>",
    "desc": "大型船のいかりを図案化した記号。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/port.webp",
    "artReady": false
  },
  {
    "id": "hotspring",
    "lv": 2,
    "cat": "meijirushi",
    "name": "温泉",
    "yomi": "おんせん",
    "svg": "<path d=\"M22 56C5 67 17 83 50 83S95 67 78 56 M35 60C47 49 21 39 35 20 M50 63C62 51 36 38 50 15 M65 60C77 49 51 39 65 20\" stroke-width=\"5\"/>",
    "desc": "「湯つぼ」と「湯けむり」の形から。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/hotspring.webp",
    "artReady": false
  },
  {
    "id": "orchard",
    "lv": 2,
    "cat": "tochi",
    "name": "果樹園",
    "yomi": "かじゅえん",
    "svg": "<circle cx=\"50\" cy=\"57\" r=\"20\" stroke-width=\"5\"/><path d=\"M50 37V19\" stroke-width=\"5\"/>",
    "desc": "リンゴや梨などの実を横から見た形。円の上に短い線がある。",
    "confuse": [
      "tea"
    ],
    "historical": false,
    "art": "assets/illustrations/orchard.webp",
    "artReady": false
  },
  {
    "id": "tea",
    "lv": 2,
    "cat": "tochi",
    "name": "茶畑",
    "yomi": "ちゃばたけ",
    "svg": "<circle class=\"fill\" cx=\"50\" cy=\"31\" r=\"5.5\"/><circle class=\"fill\" cx=\"34\" cy=\"63\" r=\"5.5\"/><circle class=\"fill\" cx=\"66\" cy=\"63\" r=\"5.5\"/>",
    "desc": "お茶の実の断面をもとにした、三つの点の記号。",
    "confuse": [
      "orchard"
    ],
    "historical": false,
    "art": "assets/illustrations/tea.webp",
    "artReady": false
  },
  {
    "id": "broadleaf",
    "lv": 2,
    "cat": "tochi",
    "name": "広葉樹林",
    "yomi": "こうようじゅりん",
    "svg": "<circle cx=\"43\" cy=\"48\" r=\"17\" stroke-width=\"5\"/><path d=\"M43 65H79\" stroke-width=\"5\"/>",
    "desc": "丸みのある広葉樹の形と地面にできる影を表す。",
    "confuse": [
      "conifer"
    ],
    "historical": false,
    "art": "assets/illustrations/broadleaf.webp",
    "artReady": false
  },
  {
    "id": "conifer",
    "lv": 2,
    "cat": "tochi",
    "name": "針葉樹林",
    "yomi": "しんようじゅりん",
    "svg": "<path d=\"M31 76L49 18 62 76H80\" stroke-width=\"5\"/>",
    "desc": "先がとがった針葉樹の形と地面にできる影を表す。",
    "confuse": [
      "broadleaf"
    ],
    "historical": false,
    "art": "assets/illustrations/conifer.webp",
    "artReady": false
  },
  {
    "id": "triangulation",
    "lv": 3,
    "cat": "sokuryo",
    "name": "三角点",
    "yomi": "さんかくてん",
    "svg": "<path d=\"M50 17L83 78H17Z\" stroke-width=\"5\"/><circle class=\"fill\" cx=\"50\" cy=\"57\" r=\"5\"/>",
    "desc": "位置をはかる「三角測量」の三角網から。",
    "confuse": [
      "benchmark"
    ],
    "historical": false,
    "art": "assets/illustrations/triangulation.webp",
    "artReady": false
  },
  {
    "id": "benchmark",
    "lv": 3,
    "cat": "sokuryo",
    "name": "水準点",
    "yomi": "すいじゅんてん",
    "svg": "<rect x=\"25\" y=\"25\" width=\"50\" height=\"50\" stroke-width=\"5\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"7\"/>",
    "desc": "高さをはかる「標石（ひょうせき）」を真上から見た形。",
    "confuse": [
      "triangulation"
    ],
    "historical": false,
    "art": "assets/illustrations/benchmark.webp",
    "artReady": false
  },
  {
    "id": "lighthouse",
    "lv": 3,
    "cat": "meijirushi",
    "name": "灯台",
    "yomi": "とうだい",
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"25\" stroke-width=\"5\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"8\"/><path d=\"M50 7V25 M50 75V93 M7 50H25 M75 50H93 M20 20L32 32 M68 68L80 80 M20 80L32 68 M68 32L80 20\" stroke-width=\"5\"/>",
    "desc": "光を放つ灯台を上から見た形から。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/lighthouse.webp",
    "artReady": false
  },
  {
    "id": "windmill",
    "lv": 3,
    "cat": "meijirushi",
    "name": "風車",
    "yomi": "ふうしゃ",
    "svg": "<circle cx=\"50\" cy=\"40\" r=\"13\" stroke-width=\"4\"/><path d=\"M45 27L37 5 M63 44L87 51 M40 49L21 68 M50 53V85 M32 85H68\" stroke-width=\"4\"/>",
    "desc": "風力発電用の風車を表す。羽根と支柱に注目。",
    "confuse": [],
    "historical": false,
    "art": "assets/illustrations/windmill.webp",
    "artReady": false
  },
  {
    "id": "monument",
    "lv": 3,
    "cat": "meijirushi",
    "name": "記念碑",
    "yomi": "きねんひ",
    "svg": "<path d=\"M34 81V30A13 13 0 0 1 60 30V81 M30 81H77\" stroke-width=\"5\"/>",
    "desc": "石碑を前から見た形と、その影を表している。",
    "confuse": [
      "castle"
    ],
    "historical": false,
    "art": "assets/illustrations/monument.webp",
    "artReady": false
  },
  {
    "id": "castle",
    "lv": 3,
    "cat": "meijirushi",
    "name": "城跡",
    "yomi": "しろあと",
    "svg": "<path d=\"M16 83V36H35V16H65V36H84V83\" stroke-width=\"5\"/>",
    "desc": "城を築いたときの「縄張り」の形から。",
    "confuse": [
      "monument"
    ],
    "historical": false,
    "art": "assets/illustrations/castle.webp",
    "artReady": false
  }
];
const COVER_READY = false;
