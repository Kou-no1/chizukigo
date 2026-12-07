# 地図記号たんけん隊 — 刷新ブランチ

- 既存の29 IDを維持。現行の28種類と歴史的な工場記号を分けた。
- 図鑑、レベル・出題方向・問題数を選択するクイズ、誤答復習、練習用地図、地理院地図へのリンク、白黒モード。
- 学習記録は端末内 localStorage の chizukigo.progress.v2 に保存する。外部送信なし。
- 記号は公開資料と照合して描き直した拡大略図（原図の寸法・細部を完全再現したものではない）。GPT Imagesの施設・風景イラストは外部素材パックを準備済み。制作台帳参照。
- ローカル確認: リポジトリのindex.htmlをブラウザで開く。自動テスト: node --test tests/symbols.test.cjs。

## Phase 2
- 6×5の町づくり、3背景、自由制作と3つの方位ミッション、消しゴム・Undo・自動保存・凡例。
- 国土地理院パンフレット原図を目視で確認して記号の略図を修正（https://www.gsi.go.jp/common/000248794.pdf）。
- 表紙原画はGPT Imagesで生成済み、バイナリ転送は未実施。承認済み素材を `python tools/import_art.py /path/to/approved-art`（Pillow必要）で取り込める。

## Phase 3
- 図鑑カードにイラスト＋地図記号を表示（登録済み素材のみ）、クイズの解答後に関連イラスト表示、画像欠落時フォールバック。
- 町づくりのお手本2種類、方位ミッションのクリア演出、配置数、印刷、スマホで地図への移動ボタン。
- 表紙1点と図鑑10点は生成・WebP最適化済みの外部素材パック。リポジトリに画像ファイルが未登録の間は従来のSVG表示を維持。
- ZIPを展開し `python tools/import_art.py /path/to/extracted-pack` （Pillow必要）。`node --test tests/symbols.test.cjs` で登録状態を検証する。

## Phase 4（途中）
- 外部素材パック：表紙1点、個別原画10点、横長暫定素材10点。残り9点は制作未完了。
- 図鑑・解説で実画像の幅高さに応じて表示し、横長素材の構図を切り落とさない。インポート時に幅・高さを記録する。
- 画像バイナリはリポジトリ未登録。SVGのフォールバックと学習記録を維持する。
- 進捗のID別内訳は `docs/asset-status.json` を参照。ZIPを展開して `python tools/import_art.py <展開先>` で登録する。

## Phase 4 続き：全29題材の外部素材パック
- 表紙＋図鑑全29題材のWebP素材を作成。個別原画12点、4:3相当の切り出し7点、横長暫定素材10点。画像バイナリは未登録。
- `python tools/import_pack.py chizukigo_all29_assets.zip --verify-only` でZIPを解凍せず検証。問題なければ `python tools/import_pack.py chizukigo_all29_assets.zip` で登録（Pillowが必要）。
- 登録後に `node --test tests/symbols.test.cjs` を実行。実ファイルから採用フラグと画像寸法が設定される。既存のSVGと学習記録は維持する。

## Phase 5：授業活用
- 授業・家庭学習メニュー：検定（各レベル全記号、80%以上合格）、テスト（5/10/全問）、提出前の正誤非表示・前の問題への移動。認定証はアプリ内の記録。別キー chizukigo.classroom.v1 に保存。
- 比較学習7組、端末の日本語音声による任意読み上げ（音声の有無は端末に依存）。
- プリント3種：名前記入・記号描画・図鑑。A4、解答別ページ、印刷画面からPDF保存。
- PWA：manifestとService Worker。HTTPSまたはlocalhostで初回のオンライン読み込み後に利用。画像は実ファイル登録後にキャッシュ対象となる。iOS/Androidのインストールは実機未検証。
- 自動テスト: `node --test tests/*.test.cjs`。全29素材は外部ZIPのままで、実画像登録および暫定17点の個別高精細化は未完了。

## Phase 6：公開前検証・画像登録
1. 外部ZIP `chizukigo_release_candidate_assets.zip` を **redesign/map-symbol-explorer ブランチのルート**にアップロードしてコミットする。ZIPのSHA-256は制作台帳を参照。
2. GitHub Actions「Import approved illustration pack」が起動する設計。検証後に全30画像の登録・採用フラグ・キャッシュ更新・単体テスト・実Chromiumの3画面サイズでの検証を行い、成功時だけ画像を刷新ブランチにコミットする。失敗時は自動コミットしない。Actionsの書き込み権限が必要。mainは変更しない。
3. Actionsが実行できない場合、ローカルで `python tools/import_pack.py chizukigo_release_candidate_assets.zip` → `node tests/release-check.cjs` → `node --test tests/*.test.cjs`。実ブラウザは `npm install --no-save --package-lock=false playwright@1.56.1`、`npx playwright install chromium`、`node tests/browser-smoke.cjs`。
4. 画像登録・原図・動作確認の結果を確認してからPRをマージ。実機iOS/Androidは別途確認。横長暫定6点とシート切り出し10点は必要に応じて個別原画へ交換可能。

## 公開状況（Phase 6完了時点）
- 2026-12-07、mainに全30画像を登録しGitHub Pagesのデプロイ成功。全画像登録状態でNode15件と実Chromiumの3画面サイズの検証成功。
- 公開URL: https://manabitane.jp/chizukigo/。実機・端末読み上げは未検証。記号は学習用拡大略図。13個別原画・10切り出し・6横長暫定素材。

## Phase 7：発信・配布
- 先生・保護者向け紹介ページ `guide/`、A4お試し問題10問＋解答 `guide/worksheet.html`、SNS原稿 `docs/social-launch.md` を追加。
- `tools/build_media.cjs` は実Chromiumの画面を撮影し、1080×1920の字幕付き無音MP4と2ページのA4 PDFを生成・検査する。発信素材は専用ブランチのActionsで作成する。

## 全問タイムアタック（地図でさがす）
- 練習モードと全28問タイムアタックを選択。現行28題材を重複なしで1回ずつ出題し、昔の工場記号は除外。
- 5つの候補から正しい記号を選ぶとすぐ次へ。誤答は同じ問題で再挑戦、誤答数を表示。加算ペナルティなし。
- 計測は performance.now() による経過時間（0.01秒単位）。全問完了時のみ、自己ベストと最近10件を端末内 `chizukigo.map-race.v1` に保存。同タイムの場合は誤答の少ない記録を優先。別端末とは共有しない。途中離脱は保存しない。既存の学習記録・まちづくり・検定の保存キーは変更なし。
- Service Workerのシェルに map-race.js を追加。初回オンライン読み込み後はオフラインでも遊べる。

## 地図探索の背景・成長グラフ
- 町・田園・山・海辺の4種類の架空の練習地図。練習モードでは毎問背景を変更し、全28問タイムアタックでは7問ごとに切替。地図は模式図で、地図記号の配置は出題用にランダム。
- 5候補、全28問、タイマー、判定、記録保存キーは従来と同じ。背景と出題記号は独立し、これまでのベストと最近10件を保持。
- 最近2〜10件のタイムを古い順にグラフ化。速い記録ほど上に表示。グラフは保存済みの履歴だけを用い、架空の数値を補完しない。SVG背景とグラフはオフライン利用可能。

## 地図探索チャレンジ・特訓
- 通常全28問の自己ベストを使ったアプリ内探検ランク（完走／3分以内／2分以内／90秒以内／60秒以内）。基準はゲーム上の目安で公的な認定ではない。
- ノーミス：5候補、全28問。1回の誤答で終了し、完走したときだけ別キーにベストと最近10件を保存。
- 大きな地図：12候補、全28問。通常と同じ計測と再挑戦ルール、独立した記録。4列×3行のタップ領域。
- 苦手特訓：既存の学習記録から最近の誤答・正答率75%以下の記号を最大10種類選択。初回回答を通常・ノーミス・大きな地図の学習記録へ反映。特訓は時間制限なし。途中離脱のタイムは保存しない。
- 既存の通常タイムアタックキー `chizukigo.map-race.v1` と学習記録キーを維持。別モードのキーは `chizukigo.map-race.perfect.v1` と `chizukigo.map-race.large.v1`。
