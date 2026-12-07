# 地図記号たんけん隊 — 刷新ブランチ

- 既存の29 IDを維持。現行の28種類と歴史的な工場記号を分けた。
- 図鑑、レベル・出題方向・問題数を選択するクイズ、誤答復習、練習用地図、地理院地図へのリンク、白黒モード。
- 学習記録は端末内 localStorage の chizukigo.progress.v2 に保存する。外部送信なし。
- 記号は公開資料と照合して描き直した拡大略図（原図の寸法・細部を完全再現したものではない）。GPT Imagesの施設イラストは未生成。制作台帳参照。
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
