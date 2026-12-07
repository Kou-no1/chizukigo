/* 国土地理院の公開資料を参照した学習用拡大略図。公式画像の原寸複製ではありません。 */
const SYMBOLS = [
  {
    "id": "school",
    "lv": 1,
    "cat": "shisetsu",
    "name": "小・中学校",
    "yomi": "しょう・ちゅうがっこう",
    "svg": "<path d=\"M50 22V31 M23 36H77 M32 39Q39 56 77 76 M68 39Q58 62 23 76\"/>",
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
    "svg": "<path d=\"M25 23H75V60L50 80 25 60Z M50 32V62 M35 47H65\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"34\"/><path d=\"M25 29H75 M17 45H83 M50 45V83\"/>",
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
    "svg": "<path d=\"M19 25H81 M28 39H72 M28 25V79 M72 25V79\"/>",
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
    "svg": "<path d=\"M50 20V80 M20 50H80 M50 20H30 M20 50V72 M50 80H70 M80 50V28\"/>",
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
    "svg": "<path d=\"M40 35V65 M60 35V65\"/>",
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
    "svg": "<path d=\"M30 42L50 62 70 42\"/>",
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
    "svg": "<path d=\"M20 24A30 30 0 0 0 80 24 M50 54V83\"/>",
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
    "svg": "<path d=\"M30 18L70 82 M70 18L30 82\"/>",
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
    "svg": "<path d=\"M18 27Q36 16 50 29Q64 16 82 27L87 79Q68 68 50 82Q32 68 13 79Z M50 29V82\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\"/><circle cx=\"50\" cy=\"50\" r=\"20\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"35\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"34\"/><path d=\"M26 26L74 74 M74 26L26 74\"/>",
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
    "svg": "<path d=\"M13 38L50 17 87 38Z M20 38V78 M40 38V78 M60 38V78 M80 38V78 M12 78H88\"/>",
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
    "svg": "<path d=\"M10 43L50 15 90 43 M22 36V81 M78 36V81 M10 81H90 M53 81V47A9 9 0 0 0 35 47\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"23\"/><path d=\"M50 19V27 M50 73V81 M28 28L34 34 M66 66L72 72 M28 72L34 66 M66 34L72 28 M27 50H10V83 M73 50H90V17\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"19\" r=\"9\"/><path d=\"M50 28V82 M30 39H70 M13 60Q22 82 50 82Q78 82 87 60 M13 60L13 74 M13 60L27 60 M87 60L73 60 M87 60V74\"/>",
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
    "svg": "<path d=\"M15 59C15 85 85 85 85 59 M33 59C42 49 24 39 33 23 M50 62C59 52 41 42 50 18 M67 59C76 49 58 39 67 23\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"57\" r=\"22\"/><path d=\"M50 35V14\"/>",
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
    "svg": "<circle class=\"fill\" cx=\"50\" cy=\"28\" r=\"6\"/><circle class=\"fill\" cx=\"32\" cy=\"65\" r=\"6\"/><circle class=\"fill\" cx=\"68\" cy=\"65\" r=\"6\"/>",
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
    "svg": "<circle cx=\"43\" cy=\"50\" r=\"21\"/><path d=\"M43 71H83\"/>",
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
    "svg": "<path d=\"M27 77L44 22 59 77H82\"/>",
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
    "svg": "<path d=\"M50 15L84 78H16Z\"/><circle class=\"fill\" cx=\"50\" cy=\"60\" r=\"5\"/>",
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
    "svg": "<rect x=\"23\" y=\"23\" width=\"54\" height=\"54\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"8\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"50\" r=\"24\"/><circle class=\"fill\" cx=\"50\" cy=\"50\" r=\"9\"/><path d=\"M50 10V26 M50 74V90 M10 50H26 M74 50H90 M22 22L33 33 M67 67L78 78 M22 78L33 67 M67 33L78 22\"/>",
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
    "svg": "<circle cx=\"50\" cy=\"40\" r=\"12\"/><path d=\"M47 28L38 9 M61 43L83 49 M41 49L25 66 M50 52V82 M35 82H65\"/>",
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
    "svg": "<path d=\"M31 79V31A16 16 0 0 1 63 31V79H82 M23 79H63\"/>",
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
    "svg": "<path d=\"M17 82V43H35V23H65V43H83V82\"/>",
    "desc": "城を築いたときの「縄張り」の形から。",
    "confuse": [
      "monument"
    ],
    "historical": false,
    "art": "assets/illustrations/castle.webp",
    "artReady": false
  }
];
