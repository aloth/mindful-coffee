🇺🇸 [English](README.md) | 🇩🇪 [Deutsch](README_de.md) | 🇪🇸 [Español](README_es.md) | 🇫🇷 [Français](README_fr.md) | 🇮🇹 [Italiano](README_it.md) | 🇧🇷 [Português](README_pt-BR.md) | 🇳🇱 [Nederlands](README_nl.md) | 🇸🇪 [Svenska](README_sv.md) | 🇯🇵 **日本語** | 🇰🇷 [한국어](README_ko.md) | 🇨🇳 [简体中文](README_zh-Hans.md) | 🇹🇼 [繁體中文](README_zh-Hant.md)

# <img src="docs/assets/app-icon.png" alt="" width="34" align="absmiddle"> Mindful Coffee - iPhone・iPad・Mac 用カフェイントラッカー & 抽出ジャーナル

[![App Store](https://img.shields.io/badge/App_Store-ダウンロード-blue?logo=apple&logoColor=white)](https://apps.apple.com/jp/app/mindful-coffee-tracks-caffeine/id6742878005)
[![Swift](https://img.shields.io/badge/Swift-6.0-orange?logo=swift&logoColor=white)](https://swift.org)
[![プラットフォーム](https://img.shields.io/badge/プラットフォーム-iOS_17+-lightgrey?logo=apple)](https://developer.apple.com/ios/)

<p align="center">
  <img src="docs/assets/hero-devices.png" alt="Mindful Coffee - 睡眠予測とコルチゾールリズム最適化を備えたスマートなカフェイン管理" width="760">
</p>

**[mindfulcoffee.alexloth.com](https://mindfulcoffee.alexloth.com/)** · **[Privacy Policy](https://mindfulcoffee.alexloth.com/privacy.html)**

**おいしく淹れて、ぐっすり眠る。**

Mindful Coffee は、本格的な**抽出ジャーナル**と、自分の代謝に合わせたカフェインモデルを組み合わせ、すべてオンデバイスで睡眠予測まで行う唯一の iOS アプリです。エスプレッソ、V60、エアロプレス、ケメックス、コールドブリュー、抹茶、お茶など 1 杯ずつ記録し、いつカフェインが体から抜けるかを正確に把握し、自分の自然なコルチゾールリズムを理解できます。Apple の **Liquid Glass** デザイン言語で構築。**Mindful Apps** ファミリーの 1 つで、[Mindful Body](https://github.com/aloth/mindful-body) と並びます。

[![App Store でダウンロード](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/jp/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)

## ハイライト

### ☕ 抽出ジャーナル
エスプレッソ、V60、エアロプレス、ケメックス、フレンチプレス、モカ、コールドブリューに加え、お茶、抹茶、工夫茶まで対応。挽き目、ドーズ、レシオ、時間、温度、評価をひとつの美しいフローで記録します。レシピを内蔵し、過去の抽出からのスマート提案で素早くダイヤルイン、ベストな 1 杯を分析で見つけられます。新しい抽出は同じ抽出方法の前回の記録から始まり、ドーズ・レシオ・湯量（または抽出量）は互いに自動計算されます。ストップウォッチはスクロール中も動き続け、蒸らしやプレインフュージョンの時間をワンタップで保存できます。

### 🧬 コルチゾール × カフェインモデル
あなた専用の半減期モデルが、カフェインが体から抜けるタイミングと、眠りに入れるタイミングを予測。コルチゾールリズム表示で自然なエネルギーカーブを可視化し、コーヒーが本当に効く時間帯にタイミングを合わせられます。 通常の起床時刻は Apple Health の睡眠データから自動的に算出されます。単一の朝ではなく最大 14 晩の中央値を使うため、設定作業なしで実際のリズムに合ったタイミング提案が得られます。

### ❤️ Apple ヘルスケアからの Body Insights
カフェイン摂取量と、体の実際の反応を結びつけて確認できます。睡眠の相関では、1 日の摂取量が睡眠時間にどう影響するかが分かります。安静時心拍数の相関（Pro）では、コーヒーを増やすと循環器系のベースラインが本当に変わるのかを確認できます。

### ⌚ Apple Watch、Siri、コントロールセンター
あらゆる現行文字盤で「現在のカフェイン」と「就寝予測」のコンプリケーションを表示。コンプリケーションをタップすれば、デフォルト飲料を 1 画面で記録できます。「Hey Siri, log a coffee」と言えば、アプリを開かずに記録。コルチゾールウィンドウのアラートが、ちょうど良いタイミングで通知してくれます。iOS 18 以降は、コントロールセンターの「コーヒーを記録」コントロールでデフォルト飲料をワンタップで記録できます。

### 🤖 完全オンデバイスの AI インサイト
Apple Intelligence が、エネルギーレベル、時間帯、睡眠パターンに合わせたパーソナライズされたカフェイン解説を生成します。研究基盤は [JudgeGPT プロジェクト](https://github.com/aloth/JudgeGPT)。データはあなたのデバイスから一切外に出ません。

### 🖥️ iPhone Duo・iPad・Mac向けアダプティブBentoレイアウト
iPhone Duo、iPad、Apple Silicon Mac向けに、今日、ボディ、記録、抽出ログ、履歴、設定をマルチカラムBentoレイアウトで最適化。ワイド画面の「今日」には睡眠への影響カードと7日間の継続チャートが加わり、ボディ＆睡眠では睡眠相関と安静時心拍数を分割ビューで並べて確認できます。

### 🔒 Apple との連携とプライバシー
HealthKit でカフェインを Apple ヘルスケアに書き込み、睡眠と安静時心拍数を読み取ります。オプションの iCloud 同期で、あなた自身の iCloud を通じて iPhone・iPad・Mac 間を同期。CSV エクスポートでデータの完全な所有権を保てます。すべての計算と AI はローカルで動作します。アカウント不要、広告なし、トラッキングなし、サードパーティの分析ツールなし。購入の処理は Apple と RevenueCat が行います。

## Pro 機能

| 機能 | Pro? |
|---|---|
| 抽出ジャーナル & 抽出アナリティクス | Pro |
| 安静時心拍数の相関分析 | Pro |
| AI インサイト（Apple Intelligence） | Pro |
| ウィジェットのカスタマイズ | Pro |
| HealthKit 双方向同期、CSV インポート/エクスポート | Pro |
| カフェイン・コルチゾール追跡、睡眠予測、睡眠相関、ウィジェット、Watch コンプリケーション、Siri | 無料 |

*AI インサイトには iPhone 15 Pro または 16 シリーズ、M1 以降の iPad Air/Pro、A17 Pro 搭載の iPad mini、または Apple Silicon 搭載 Mac、iOS 18.1+ / iPadOS 18.1+ / macOS 15.1+ が必要です。*

## スクリーンショット

<table>
<tr>
<td width="50%">

### リアルタイムのカフェイン × コルチゾール
カフェインの減衰カーブと、自然なコルチゾールリズムを並べて表示。最適なタイミングをパーソナライズして提案します。

<img src="screenshots/mindful-coffee-caffeine-tracker-cortisol-rhythm-chart.png" alt="Mindful Coffee のカフェイン減衰チャートとコルチゾールリズム、睡眠予測" width="400"/>

</td>
<td width="50%">

### Body Insights
カフェイン摂取量が、Apple ヘルスケアの睡眠時間と安静時心拍数とどう関係しているかを確認できます。

<img src="screenshots/caffeine-sleep-correlation-analysis-ios-app.png" alt="カフェインと睡眠の相関分析" width="400"/>

</td>
</tr>
<tr>
<td width="50%">

### スマート予測付きのクイック記録
コーヒー、お茶、エナジードリンクを瞬時に記録。1 杯ごとに、睡眠への影響をリアルタイムで予測します。履歴のエントリをタップして編集したり、記録直後に取り消したりもできます。

<img src="screenshots/coffee-tea-caffeine-logging-interface-smart-predictions.png" alt="飲料アイコンとスマートな睡眠予測を備えたクイック記録 UI" width="400"/>

</td>
<td width="50%">

### あなた専用の代謝キャリブレーション
感受性、半減期、睡眠閾値、コルチゾールパラメータを調整して、あなたの体に合ったトラッキングへ。

<img src="screenshots/cortisol-rhythm-settings-personal-metabolism-assistant.png" alt="代謝アシスタントとコルチゾールリズム設定" width="400"/>

</td>
</tr>
<tr>
<td width="50%">

### iPhone Duo アダプティブダッシュボード
ライブカフェイン曲線と今日のドリンク・クイック記録を並べて表示するマルチカラム「今日」画面。

<img src="docs/assets/gallery/07-iphone-duo-dashboard.png" alt="Mindful Coffee 6.5 iPhone Duo マルチカラム今日ダッシュボード" width="400"/>

</td>
<td width="50%">

### iPad 13" & Mac Bentoダッシュボード
カフェイン曲線の下に睡眠への影響と7日間の継続カードを備えた拡張「今日」ダッシュボード。

<img src="docs/assets/gallery/08-ipad-13-dashboard.png" alt="Mindful Coffee 6.5 iPad 13インチ 拡張Bentoダッシュボード" width="400"/>

</td>
</tr>
</table>

## まずはプライバシー

データはあなたのデバイス内に留まるか、個人の iCloud で安全に同期されます。すべての記録は SwiftData でローカルに保存され、HealthKit へのアクセスはあなたの明示的な許可が必要、そして**すべての計算・分析・AI インサイトは完全にオンデバイスで動作します**。カフェインログや健康データが私たちや第三者に送信されることはありません。

詳しくは[プライバシーポリシー](https://github.com/aloth/mindful-coffee/blob/main/privacy_policy.md)をご覧ください。

## リソース

- 📖 [**FAQ**](./FAQ_ja.md) - カフェインの科学、アプリの機能、トラブルシューティング · ほかに [English](./FAQ.md) · [Deutsch](./FAQ_de.md) · [Español](./FAQ_es.md) · [Français](./FAQ_fr.md) · [Italiano](./FAQ_it.md) · [Português](./FAQ_pt-BR.md) · [Nederlands](./FAQ_nl.md) · [Svenska](./FAQ_sv.md) · [한국어](./FAQ_ko.md) · [简体中文](./FAQ_zh-Hans.md) · [繁體中文](./FAQ_zh-Hant.md)
- 🔬 [**研究の背景**](./RESEARCH_BACKGROUND.md) - コルチゾールモデルの科学
- 🌍 **対応言語** - 英語・ドイツ語・スペイン語・フランス語・イタリア語・ポルトガル語（ブラジル）・オランダ語・スウェーデン語・日本語・韓国語・簡体中国語・繁体中国語に完全ローカライズ
- 🌐 [**公式サイト**](http://mindfulcoffee.alexloth.com)
- 🧘 **関連アプリ** - [Mindful Body](https://github.com/aloth/mindful-body) · [Trackless Links](https://github.com/aloth/trackless-links)

## 研究コラボレーション

クロノバイオロジー、睡眠科学、関連分野の研究者・学生の方は `support@alexloth.com` までご連絡ください。

## フィードバック

- 🐛 [バグを報告](https://github.com/aloth/mindful-coffee/issues/new?template=bug_report.md)
- 💡 [機能を提案](https://github.com/aloth/mindful-coffee/issues/new?template=feature_request.md)

[![App Store でダウンロード](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/jp/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)
