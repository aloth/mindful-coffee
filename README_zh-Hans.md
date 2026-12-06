🇺🇸 [English](README.md) | 🇩🇪 [Deutsch](README_de.md) | 🇪🇸 [Español](README_es.md) | 🇫🇷 [Français](README_fr.md) | 🇮🇹 [Italiano](README_it.md) | 🇧🇷 [Português](README_pt-BR.md) | 🇳🇱 [Nederlands](README_nl.md) | 🇸🇪 [Svenska](README_sv.md) | 🇯🇵 [日本語](README_ja.md) | 🇰🇷 [한국어](README_ko.md) | 🇨🇳 **简体中文** | 🇹🇼 [繁體中文](README_zh-Hant.md)

# <img src="docs/assets/app-icon.png" alt="" width="34" align="absmiddle"> Mindful Coffee - 适用于 iPhone、iPad 和 Mac 的咖啡因追踪 & 冲煮日志

[![App Store](https://img.shields.io/badge/App_Store-下载-blue?logo=apple&logoColor=white)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005)
[![Swift](https://img.shields.io/badge/Swift-6.0-orange?logo=swift&logoColor=white)](https://swift.org)
[![平台](https://img.shields.io/badge/平台-iOS_17+-lightgrey?logo=apple)](https://developer.apple.com/ios/)

<p align="center">
  <img src="docs/assets/hero-devices.png" alt="Mindful Coffee - 智能咖啡因追踪，配合睡眠预测与皮质醇节律优化" width="760">
</p>

**[mindfulcoffee.alexloth.com](https://mindfulcoffee.alexloth.com/)** · **[Privacy Policy](https://mindfulcoffee.alexloth.com/privacy.html)**

**冲得更好。睡得更香。**

Mindful Coffee 是唯一一款将完整的**冲煮日志**与个人化咖啡因代谢模型相结合，并在设备本地完成睡眠预测的 iOS 应用。无论 Espresso、V60、爱乐压、Chemex、冷萃、抹茶还是茶，每一杯都能记录，让你清楚知道咖啡因何时排出体外，并理解身体自然的皮质醇节律。采用 Apple **Liquid Glass** 设计语言打造，是 **Mindful Apps** 系列的一员，与 [Mindful Body](https://github.com/aloth/mindful-body) 并列。

[![从 App Store 下载](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)

## 亮点

### ☕ 冲煮日志
Espresso、V60、爱乐压、Chemex、法压、摩卡壶、冷萃，以及茶、抹茶、工夫茶。研磨度、粉量、比例、时间、温度、评分，全部在一个流畅的界面中记录。内置配方，结合过往数据的智能建议帮你更快调试，再用分析功能找出最佳一杯。新建冲煮会沿用同一方法上一次冲煮的参数，粉量、比例和水量（或萃取量）会相互换算，计时器在滚动页面时也会继续计时，并可一键保存焖蒸或预浸时间。

### 🧬 皮质醇 × 咖啡因模型
基于个人化的半衰期模型，预测咖啡因何时排出体外、身体何时准备好入睡。皮质醇节律视图展示你天然的能量曲线，让你把咖啡安排在真正有效的时间窗口。 你通常的起床时间会自动依据 Apple Health 的睡眠数据推算，取最多 14 个晚上的中位数，而非某一个早晨，因此无需任何设置，时间建议就能贴合你真实的作息节律。

### ❤️ 来自「健康」的 Body Insights
将咖啡因摄入与身体的真实反应交叉对照。睡眠相关性显示不同每日摄入量对睡眠时长的影响，静息心率相关性（Pro）则告诉你更多咖啡是否真的会推高心血管基线。

### ⌚ Apple Watch、Siri 与控制中心
所有现代表盘都可显示「当前咖啡因」和「就寝预测」复杂功能。点击复杂功能即可一屏内记录默认饮品。无需打开应用，「嘿 Siri，记一杯咖啡」即可记录。皮质醇时段提醒会在合适的时刻提示你。在 iOS 18 及更高版本中，控制中心里的「记录咖啡」控制可一键记录默认饮品。

### 🤖 完全本地的 AI 洞察
Apple Intelligence 提供个性化的咖啡因点评，根据你的精力水平、时段与睡眠模式自动调整。AI 研究基础来自 [JudgeGPT 项目](https://github.com/aloth/JudgeGPT)。所有数据都不会离开你的设备。

### 🖥️ 适配 iPhone Duo、iPad 与 Mac 的自适应 Bento 布局
专为 iPhone Duo、iPad 和 Apple Silicon Mac 打造的多栏 Bento 面板，覆盖今日、身体、记录、冲煮日志、历史和设置。宽屏今日页在代谢曲线下方扩展了睡眠影响卡片与 7 天一致性图表，身体与睡眠页面则以分栏视图并排展示睡眠相关性与静息心率。

### 🔒 Apple 生态整合与隐私
HealthKit 将咖啡因写入「健康」应用，并读取睡眠和静息心率数据。可选的 iCloud 同步通过你自己的 iCloud 在 iPhone、iPad 与 Mac 之间同步。CSV 导出让数据完全归你所有。所有计算与 AI 都在本地运行。无需账号，没有广告，没有追踪，没有第三方分析；购买由 Apple 和 RevenueCat 处理。

## Pro 功能

| 功能 | 是否 Pro? |
|---|---|
| 冲煮日志与冲煮分析 | Pro |
| 静息心率相关性分析 | Pro |
| AI 洞察（Apple Intelligence） | Pro |
| 小组件自定义 | Pro |
| HealthKit 双向同步与 CSV 导入/导出 | Pro |
| 咖啡因与皮质醇追踪、睡眠预测、睡眠相关性、小组件、Watch 复杂功能、Siri | 免费 |

*AI 洞察需要 iPhone 15 Pro 或 16 系列、搭载 M1 及以上的 iPad Air/Pro、搭载 A17 Pro 的 iPad mini，或 Apple Silicon Mac，运行 iOS 18.1+ / iPadOS 18.1+ / macOS 15.1+。*

## 截图

<table>
<tr>
<td width="50%">

### 实时咖啡因 × 皮质醇
咖啡因衰减曲线与身体自然皮质醇节律并排呈现，配合个性化的时间建议。

<img src="screenshots/mindful-coffee-caffeine-tracker-cortisol-rhythm-chart.png" alt="Mindful Coffee 实时咖啡因衰减曲线与皮质醇节律及睡眠预测" width="400"/>

</td>
<td width="50%">

### Body Insights
查看咖啡因摄入与「健康」中的睡眠时长和静息心率之间的关联。

<img src="screenshots/caffeine-sleep-correlation-analysis-ios-app.png" alt="咖啡因与睡眠相关性分析" width="400"/>

</td>
</tr>
<tr>
<td width="50%">

### 智能预测的快速记录
快速记录咖啡、茶或能量饮料。每一杯都能实时看到对睡眠的影响预测。在「历史」中轻点记录即可编辑，刚记录完也可以立即撤销。

<img src="screenshots/coffee-tea-caffeine-logging-interface-smart-predictions.png" alt="带饮品图标和智能睡眠预测的快速记录界面" width="400"/>

</td>
<td width="50%">

### 个性化代谢校准
调节敏感度、半衰期、睡眠阈值和皮质醇参数，让追踪贴合你的身体。

<img src="screenshots/cortisol-rhythm-settings-personal-metabolism-assistant.png" alt="个人代谢助手与皮质醇节律设置" width="400"/>

</td>
</tr>
<tr>
<td width="50%">

### iPhone Duo 自适应仪表盘
多栏今日视图，将实时咖啡因代谢曲线与快速记录及今日饮品并排呈现。

<img src="docs/assets/gallery/07-iphone-duo-dashboard.png" alt="Mindful Coffee 6.5 在 iPhone Duo 上的多栏今日仪表盘" width="400"/>

</td>
<td width="50%">

### iPad 13" 与 Mac Bento 仪表盘
扩展的今日视图在咖啡因曲线下方新增睡眠影响与 7 天一致性卡片。

<img src="docs/assets/gallery/08-ipad-13-dashboard.png" alt="Mindful Coffee 6.5 在 13 英寸 iPad 上的扩展 Bento 仪表盘" width="400"/>

</td>
</tr>
</table>

## 隐私优先

你的数据始终留在设备上，或通过你的个人 iCloud 安全同步。所有摄入数据都通过 SwiftData 本地存储，HealthKit 访问需要你明确授权，**所有计算、分析与 AI 洞察都完全在设备上运行**。你的咖啡因记录和健康数据绝不会发送给我们或任何第三方。

阅读完整的[隐私政策](https://github.com/aloth/mindful-coffee/blob/main/privacy_policy.md)。

## 资源

- 📖 [**常见问题**](./FAQ_zh-Hans.md) - 咖啡因科学、应用功能、问题排查 · 也有 [English](./FAQ.md) · [Deutsch](./FAQ_de.md) · [Español](./FAQ_es.md) · [Français](./FAQ_fr.md) · [Italiano](./FAQ_it.md) · [Português](./FAQ_pt-BR.md) · [Nederlands](./FAQ_nl.md) · [Svenska](./FAQ_sv.md) · [日本語](./FAQ_ja.md) · [한국어](./FAQ_ko.md) · [繁體中文](./FAQ_zh-Hant.md)
- 🔬 [**研究背景**](./RESEARCH_BACKGROUND.md) - 皮质醇模型背后的科学
- 🌍 **支持语言** - 完整本地化为英语、德语、西班牙语、法语、意大利语、葡萄牙语（巴西）、荷兰语、瑞典语、日语、韩语、简体中文和繁体中文
- 🌐 [**官方网站**](http://mindfulcoffee.alexloth.com)
- 🧘 **相关应用** - [Mindful Body](https://github.com/aloth/mindful-body) · [Trackless Links](https://github.com/aloth/trackless-links)

## 研究合作

如果你是从事时间生物学、睡眠科学或相关领域的研究者或学生，欢迎邮件至 `support@alexloth.com`。

## 反馈

- 🐛 [报告错误](https://github.com/aloth/mindful-coffee/issues/new?template=bug_report.md)
- 💡 [建议功能](https://github.com/aloth/mindful-coffee/issues/new?template=feature_request.md)

[![从 App Store 下载](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)
