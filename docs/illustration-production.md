# GPT Images イラスト制作台帳

状態: 個別原画13点・4:3相当の素材シート切り出し10点・横長暫定素材6点。全29題材＋表紙の外部素材パック検証済み。実ファイル登録待ち。

## 共通プロンプト
小学校社会科の地図記号図鑑用の上質な絵本イラスト。日本の風景・建物。淡い水彩と細い色鉛筆の質感、明快なシルエット、自然な日光、落ち着いた青・クリーム・レンガ色、背景は簡潔。横4:3、余白を十分に確保。文字、数字、ロゴ、地図記号、透かし、枠線は一切入れない。対象物は明確で、隣接する別の記号と混同しない。

| ID | 題材 | 保存先 | 状態 |
|---|---|---|---|
| school | 日本の小学校、校舎と校庭 | assets/illustrations/school.webp | 個別原画完成・未登録 |
| hospital | 日本の救急病院の建物と救急車 | assets/illustrations/hospital.webp | 個別原画完成・未登録 |
| post | 日本の郵便局と郵便ポスト | assets/illustrations/post.webp | 個別原画完成・未登録 |
| shrine | 神社の鳥居と参道 | assets/illustrations/shrine.webp | 個別原画完成・未登録 |
| temple | 日本の寺院の本堂 | assets/illustrations/temple.webp | 個別原画完成・未登録 |
| rice | 水田と稲の切り株 | assets/illustrations/rice.webp | 個別原画完成・未登録 |
| field | 畑と二葉の苗 | assets/illustrations/field.webp | 個別原画完成・未登録 |
| factory | 工場の機械と歯車 | assets/illustrations/factory.webp | 個別原画完成・未登録 |
| fire | 消防署と消防車、昔のさすまた | assets/illustrations/fire.webp | 個別原画完成・未登録 |
| koban | 町の交番 | assets/illustrations/koban.webp | 個別原画完成・未登録 |
| library | 図書館と開いた本 | assets/illustrations/library.webp | 4:3相当の切り出し素材・未登録 |
| cityhall | 日本の市役所 | assets/illustrations/cityhall.webp | 4:3相当の切り出し素材・未登録 |
| townhall | 小さな町の役場 | assets/illustrations/townhall.webp | 4:3相当の切り出し素材・未登録 |
| police | 日本の警察署 | assets/illustrations/police.webp | 横長暫定素材・未登録 |
| museum | 博物館の建物 | assets/illustrations/museum.webp | 横長暫定素材・未登録 |
| eldercare | 老人ホームの建物と杖 | assets/illustrations/eldercare.webp | 横長暫定素材・未登録 |
| powerplant | 発電所と送電設備 | assets/illustrations/powerplant.webp | 横長暫定素材・未登録 |
| port | 港湾と大型船のいかり | assets/illustrations/port.webp | 横長暫定素材・未登録 |
| hotspring | 温泉の湯と湯けむり | assets/illustrations/hotspring.webp | 横長暫定素材・未登録 |
| orchard | リンゴと梨の果樹園 | assets/illustrations/orchard.webp | 個別原画完成・未登録 |
| tea | 茶畑とお茶の実 | assets/illustrations/tea.webp | 個別原画完成・未登録 |
| broadleaf | 広葉樹とその影 | assets/illustrations/broadleaf.webp | 4:3相当の切り出し素材・未登録 |
| conifer | 針葉樹とその影 | assets/illustrations/conifer.webp | 4:3相当の切り出し素材・未登録 |
| triangulation | 山の三角点の標石 | assets/illustrations/triangulation.webp | 4:3相当の切り出し素材・未登録 |
| benchmark | 水準点の標石 | assets/illustrations/benchmark.webp | 4:3相当の切り出し素材・未登録 |
| lighthouse | 海辺の灯台 | assets/illustrations/lighthouse.webp | 個別原画完成・未登録 |
| windmill | 風力発電の風車 | assets/illustrations/windmill.webp | 4:3相当の切り出し素材・未登録 |
| monument | 石の記念碑 | assets/illustrations/monument.webp | 4:3相当の切り出し素材・未登録 |
| castle | 城跡の石垣 | assets/illustrations/castle.webp | 4:3相当の切り出し素材・未登録 |

## 採用手順
- GPT Imagesで1題材ずつ生成し、形状と題材を目視確認する。誤り・重複・文字混入は不採用。
- WebPに変換し、640×480前後、実ファイルの読み込みと画像サイズを検査する。
- 対応するIDのartReadyをtrueに更新。図鑑詳細のみで表示、クイズの記号問題には答えのヒントとして表示しない。
- スマートフォン、タブレット、Chromebookで記号の見やすさ・画像欠落・横スクロールを確認する。

出典：国土地理院「地図記号一覧」 https://www.gsi.go.jp/kohokocho/map-sign-tizukigou-2022-itiran.html と「こんなにいっぱい地図記号」 https://www.gsi.go.jp/common/000248794.pdf 。記号は学習用に拡大・簡略化した独自SVGであり、国土地理院の配布原図そのものではない。

## Phase 2
- GPT Imagesで表紙原画を生成済み（2026-12-07）。リポジトリへのバイナリ転送未実施。保存先は `assets/cover.webp`。
- `tools/import_art.py` を追加。承認済み素材をWebPに変換し、実ファイルを検証してフラグを更新する。

## Phase 3（2026-12-07）
表紙および図鑑10点をGPT Imagesで生成済み。図鑑の内訳: school, koban, orchard, field, rice, fire, shrine, temple, post, hospital。警察署 police は交番 koban と別題材のため未生成。素材はWebP変換・寸法・復号・SHA-256重複検査済み、外部素材パックとして準備。リポジトリへのバイナリ転送は未実施のため、artReady/COVER_READYはこのコミットでは変更しない。

インポート: `python tools/import_art.py /path/to/extracted-pack`。同じID・ファイル名の対応を検証し、実ファイルが存在し復号できる場合だけフラグを更新する。素材の原寸WebPを保持する。生成済み原画の再生成は不要。

## Phase 4（途中）
- 既存10点と表紙を保持し、施設10点をGPT Imagesの一覧から個別の横長素材に切り出してWebP化。元の縦横比を維持し、画像を引き伸ばさない。図鑑で全体を表示し、登録時に実寸を保存する。
- 生成物を外部素材パックで管理。残り9点は tea, broadleaf, conifer, triangulation, benchmark, lighthouse, windmill, monument, castle。生成結果がUI紹介ポスターだったため採用しない。ポスター内の完了・公開表示は実際のリポジトリ状態ではない。
- 横長素材は暫定扱い。将来は同じIDを横4:3の個別原画へ交換する。画像ファイル未登録のため公開・採用フラグは変更しない。
- 機械検証と題材の目視検品を分ける。施設の外観・規模は一例である。

## Phase 4 続き（全題材の外部素材準備）
- 茶畑と灯台を個別原画で生成。広葉樹林、針葉樹林、三角点、水準点、風車、記念碑、城跡は4:3相当の素材シートから切り出した。既存20点と表紙のハッシュを維持。
- 全29題材と表紙（計30 WebP）の復号、寸法、SHA-256、IDの一意性を確認した外部素材ZIPを作成。GitHubの画像実ファイルは未登録。
- ZIPを `python tools/import_pack.py <素材ZIP>` で直接取り込めるようにした。`--verify-only` は検査だけを行う。地図記号のSVG、学習IDと学習記録は変更しない。
- 既存10点の横長素材および7点のシート切り出しは個別原画への交換候補。全30ファイルの実際のリポジトリ登録と実ブラウザ確認は別途必要。

## Phase 6（公開準備）
- 工場を960×720個別原画へ、図書館・市役所・町村役場を714×533切り出し素材へ置換。前回のその他26画像（表紙含む）のハッシュを維持。
- 個別13点、4:3切り出し10点、横長暫定6点。素材ZIP名: chizukigo_release_candidate_assets.zip。SHA-256: 819df70c0f45ed26ffeda6014cd9ea03e95e71ab5c60106ddada92d3febadaca。
- 国土地理院のパンフレット第2ページの現行記号一覧を視覚照合。現行28題材の線・外枠・由来を確認し、SVGを調整。工場は歴史的記号として区別。学習用拡大略図であり公式原図そのものではない。
- ZIPを刷新ブランチのルートへアップロードすると、専用Actionsが検証・登録・テストを実行する設計。画像未転送のため本番未公開。未確認の生成ポスターは採用しない。
