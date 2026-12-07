/* 国土地理院『こんなにいっぱい！地図記号』の記号一覧と照合した学習用拡大SVG。公式配布ファイルそのものではない。 */
const SYMBOLS = [
  {
    "id": "school",
    "lv": 1,
    "cat": "shisetsu",
    "name": "小・中学校",
    "yomi": "しょう・ちゅうがっこう",
    "svg": "<path d=\"M50 19V32 M20 32H80 M28 33L75 77 M72 33L25 77\" stroke-width=\"11\"/>",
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
    "svg": "<path d=\"M22 21H78V59L50 82 22 59Z\" stroke-width=\"6\"/><path d=\"M50 32V66 M33 49H67\" stroke-width=\"8\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\" stroke-width=\"9\"/><path d=\"M24 31H76 M15 48H85 M50 48V85\" stroke-width=\"8\"/>",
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
    "svg": "<path d=\"M12 23H88 M23 38H77 M25 23V83 M75 23V83\" stroke-width=\"8\"/>",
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
    "svg": "<path d=\"M22 22H50V78H78 M22 78V50H78V22\" stroke-width=\"10\"/>",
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
    "svg": "<path d=\"M40 33V67 M60 33V67\" stroke-width=\"5\"/>",
    "desc": "稲を刈り取ったあとの形を表した二本の線。地形図では青色。",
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
    "svg": "<path d=\"M30 43L50 63 70 43\" stroke-width=\"5\"/>",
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
    "desc": "以前の地形図で使われた工場の記号。現行の電子地形図25000の学習対象とは分けて紹介する。",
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
    "svg": "<path d=\"M18 19A32 32 0 0 0 82 19 M50 51V88\" stroke-width=\"9\"/>",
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
    "svg": "<path d=\"M29 13L71 87 M71 13L29 87\" stroke-width=\"10\"/>",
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
    "svg": "<path d=\"M14 26Q30 14 46 23Q63 10 79 16L89 76Q73 72 55 85Q37 75 22 87Z M46 23L55 85\" stroke-width=\"7\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"39\" stroke-width=\"8\"/><circle cx=\"50\" cy=\"50\" r=\"23\" stroke-width=\"4\"/>",
    "desc": "市役所や特別区の区役所を表す二重丸。町村役場の一重丸と見分けよう。",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"36\" stroke-width=\"8\"/>",
    "desc": "町村役場や政令指定都市の区役所を表す一重丸。市役所の二重丸と見分けよう。",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\" stroke-width=\"9\"/><path d=\"M25 25L75 75 M75 25L25 75\" stroke-width=\"10\"/>",
    "desc": "交差した警棒の形を円で囲んだ記号。交番は外側の円がない。",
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
    "svg": "<path d=\"M7 37L50 12 93 37 M14 37H86 M21 37V82 M40 37V82 M60 37V82 M79 37V82 M7 82H93\" stroke-width=\"7\"/>",
    "desc": "博物館や美術館の建物の形を図案化している。",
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
    "svg": "<path d=\"M8 42L50 13 92 42 M22 34V83 M78 34V83 M8 83H92 M52 83V45C52 32 35 32 35 45\" stroke-width=\"7\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"24\" stroke-width=\"8\"/><path d=\"M50 10V26 M22 22L33 33 M78 22L67 33 M22 78L33 67 M78 78L67 67 M50 74V90 M26 50H10V90 M74 50H90V10\" stroke-width=\"8\"/>",
    "desc": "発電所や変電所を示す。発電機を歯車と電気回路の形で表したといわれている。",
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
    "svg": "<circle cx=\"50\" cy=\"16\" r=\"9\" stroke-width=\"4\"/><path d=\"M50 25V86 M34 39H66 M14 71Q27 87 50 87Q73 87 86 71 M14 71H26 M14 71V83 M86 71H74 M86 71V83\" stroke-width=\"4\"/>",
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
    "svg": "<path d=\"M21 56C3 67 18 83 50 83S97 67 79 56 M35 61C47 48 21 39 35 20 M50 63C62 50 36 38 50 15 M65 61C77 48 51 39 65 20\" stroke-width=\"5\"/>",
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
    "desc": "お茶の実を半分に切った断面を表した三つの点。",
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
    "svg": "<circle cx=\"43\" cy=\"46\" r=\"18\" stroke-width=\"5\"/><path d=\"M43 64H73\" stroke-width=\"5\"/>",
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
    "svg": "<path d=\"M32 76L48 18 62 76H79\" stroke-width=\"5\"/>",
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
    "svg": "<path d=\"M50 17L83 78H17Z\" stroke-width=\"5\"/><circle class=\"fill\" cx=\"50\" cy=\"57\" r=\"6\"/>",
    "desc": "測量に使う三角形のネットワークを表した形。三角点などの位置を示す。",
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
    "svg": "<rect x=\"25\" y=\"25\" width=\"50\" height=\"50\" stroke-width=\"6\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"7\"/>",
    "desc": "水準点の標石を上から見た形。高さを測るための目印。",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"25\" stroke-width=\"5\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"9\"/><path d=\"M50 7V25 M50 75V93 M7 50H25 M75 50H93 M20 20L32 32 M68 68L80 80 M20 80L32 68 M68 32L80 20\" stroke-width=\"5\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"40\" r=\"13\" stroke-width=\"4\"/><path d=\"M46 27L38 7 M62 44L87 51 M40 50L21 68 M50 53V85 M34 85H66\" stroke-width=\"4\"/>",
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
    "svg": "<path d=\"M34 81V31A13 13 0 0 1 60 31V81 M34 81H74\" stroke-width=\"5\"/>",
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
