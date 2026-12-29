# 字組 トーン研究室 v1.16.1

AAに光と影をつけて、背景や雨、雪を重ねられる無料の編集ツールです。仕上がりは文字のままコピーできます。

[ブラウザで使う](https://kntri.github.io/ToneLab/app/)　｜　[公式サイト](https://kntri.github.io/ToneLab/)　｜　[操作ガイド](https://kntri.github.io/ToneLab/guide.html)　｜　[最新版のZIP](https://github.com/KNTRI/ToneLab/releases/latest/download/Jigumi_ToneLab.zip)

## v1.16.1 で背景の線を修正

夜景のビル、海辺の手すり、窓辺の窓枠が行ごとにずれる問題を修正しました。以前の作業には保存時の背景が残ります。かんたんモードの「背景合成」で同じ背景を選び直すと、手前の位置を保ったまま修正版に交換できます。

[背景だけのMLT 3枚を保存](https://kntri.github.io/ToneLab/assets/Backgrounds1161.mlt)　｜　[作例と差し替え手順](https://kntri.github.io/ToneLab/guide.html#quick-bg)

## 雨を残したまま、猫の毛並みを変えてみる

1. 「星見ねこ」のまま「テンプレート調整」で「夕立の帰り道」を選びます。
2. 「柄・光源」に戻り、「毛束 × つや」を選びます。緑の印をドラッグして、光沢の位置を合わせます。
3. 「光と影」で手前の猫の明るさを調整します。「テンプレート調整」では場面全体の光と雨の量を変えられます。
4. 「背景合成」で「海辺」を選び、作業後の猫をドラッグします。自分のAAを背景に使うこともできます。
5. 「投稿チェック」で連続した半角空白・行幅・文字コードを確認し、「完成AAをコピー」を押します。実際の表示は投稿先のフォントや空白の扱いによって変わります。

![夕立の帰り道の演出を残して毛並みを編集する例](docs/assets/tone116.png)

## v1.00からの主な変更

| 版 | できること |
| --- | --- |
| [v1.16.1](https://kntri.github.io/ToneLab/guide.html#quick-bg) | 文字の表示幅を使って夜景・海辺・窓辺の線を揃え、背景だけのMLTを追加 |
| [v1.16](https://kntri.github.io/ToneLab/guide.html#tabs) | 4タブを常時表示。演出を残したまま、手前の光や柄を編集 |
| [v1.15](https://kntri.github.io/ToneLab/guide.html#quick-bg) | かんたんモードで背景合成。夜景、海辺、窓辺、独自の背景に対応 |
| [v1.14](https://kntri.github.io/ToneLab/guide.html#templates) | おすすめの演出14組、自作テンプレート、比較表示の切り替え |
| [v1.13](https://kntri.github.io/ToneLab/guide.html#blend) | 光と影の境目を文字の密度で調整 |
| [v1.12](https://kntri.github.io/ToneLab/guide.html#scene) | 作業前後を左右または上下に並べて編集 |
| [v1.11](https://kntri.github.io/ToneLab/guide.html#layers) | 背景と前後の人物を3層で合成し、同じ光で照らす |
| [v1.10](https://kntri.github.io/ToneLab/guide.html#effects) | 場面ごとの照明、特殊効果、光の逆算、5枚の連続演出 |
| [v1.01](https://kntri.github.io/ToneLab/guide.html#rays) | 光芒のガイド線が左上に小さく表示される問題を修正 |
| [v1.00](https://kntri.github.io/ToneLab/guide.html#book) | 反復面の検出、部分編集、光芒、投稿チェック、旧版からの履歴コピー |

[各機能の操作例と変更点](https://kntri.github.io/ToneLab/#release)　｜　[公開版の一覧](https://github.com/KNTRI/ToneLab/releases)

## オフラインで使う

[Releases](https://github.com/KNTRI/ToneLab/releases/latest) の **Jigumi_ToneLab.zip** をすべて展開し、**Guide.html** をPCのChromeかEdgeで開いてください。通常版・プライベート版、操作ガイド、演出設定JSON、作例MLT 12ファイル・計119枚が入っています。

## 作業の保存と引き継ぎ

かんたんモードでは「作業履歴」→「今のJSON」に原稿、トーン、演出、背景と配置が入ります。別のブラウザや端末に移るときは、旧版で保存してから「作業履歴」→「読込」→「選んだ版に戻る」の順に操作します。v0.99.5以前やRC1から同じサイトで移るときは「旧版から取込」で履歴をコピーできます。原稿集とプロファイルJSONは別途保存してください。

詳細モードの演出は「作業保存」、自作テンプレートとお気に入りは「一覧・管理」→「書き出し」で保存します。旧版で「原稿に適用」を使った作業は元の表示で開き、手前の柄や光を編集すると「トーンの上に適用」に切り替わります。

原稿はブラウザ内で処理します。[プライベート版](https://kntri.github.io/ToneLab/app/?private=1) では自動保存しません。タブを閉じる前に必要な作業を書き出してください。

[不具合・要望](https://github.com/KNTRI/ToneLab/issues) にはバージョン、ブラウザ、再現手順をお書きください。未公開の原稿や作業JSONは投稿しないでください。

字形には Noto Sans CJK JP と独自の記号を使用しています。[フォントのライセンス](docs/OFL.txt)
