🇺🇸 [English](README.md) | 🇩🇪 [Deutsch](README_de.md) | 🇪🇸 [Español](README_es.md) | 🇫🇷 [Français](README_fr.md) | 🇮🇹 [Italiano](README_it.md) | 🇧🇷 [Português](README_pt-BR.md) | 🇳🇱 [Nederlands](README_nl.md) | 🇸🇪 [Svenska](README_sv.md) | 🇯🇵 [日本語](README_ja.md) | 🇰🇷 [한국어](README_ko.md) | 🇨🇳 **简体中文** | 🇹🇼 [繁體中文](README_zh-Hant.md)

# <img src="docs/assets/app-icon.png" alt="" width="34" align="absmiddle"> Mindful Coffee - 适用于 iPhone、iPad 和 Mac 的咖啡因追踪 & 冲煮日志

[![App Store](https://img.shields.io/badge/App_Store-下载-blue?logo=apple&logoColor=white)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005)
[![Swift](https://img.shields.io/badge/Swift-6.0-orange?logo=swift&logoColor=white)](https://swift.org)
[![平台](https://img.shields.io/badge/平台-iOS_17+-lightgrey?logo=apple)](https://developer.apple.com/ios/)

<p align="center">
  <img src="docs/assets/hero-devices.png" alt="Mindful Coffee - 智能咖啡因追踪，配合睡眠预测与皮质醇节律优化" width="760">
</p>

**[mindfulcoffee.alexloth.com](https://mindfulcoffee.alexloth.com/)** · **[Privacy Policy](https://mindfulcoffee.alexloth.com/privacy.html)**

**细品每一杯，今夜安然入睡。**

Mindful Coffee 将完整的**冲煮日志**、个人化咖啡因代谢模型与设备端睡眠预测融于一款沉静克制的应用之中。记录 Espresso、V60、爱乐压、Chemex、冷萃、抹茶或茶，清楚掌握睡前咖啡因何时回落，并理解身体自然的皮质醇节律。专为 iPhone、iPad、Apple Watch 与 Mac 精心打造，与 [Mindful Body](https://github.com/aloth/mindful-body) 并列。

[![从 App Store 下载](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)

## 亮点

### Smart Pour
还想再喝一杯？拖动刻度调整份量，咖啡因估算值会随之变化。Smart Pour 会同时考虑你今天剩余的额度和睡前咖啡因目标。选择一次喝完，或分 20 分钟、60 分钟喝完，预测就会按你的饮用节奏调整。

### 收藏与历史
为每款收藏的饮品保存常喝的份量，拖动即可排序。轻点一下就能记录，也可以从历史中按上次的份量和饮用时长再记一杯。比较 7 天或 30 天的趋势，Pro 还支持 90 天。轻点日期即可查看当天的饮品。

### ☕ 冲煮日志 (Pro)
把磨豆机型号和研磨刻度保存在咖啡冲煮记录和配方中，方便下次重现喜欢的风味。支持 Espresso、V60、爱乐压、Chemex、法压、摩卡壶、冷萃以及茶、抹茶与工夫茶。在流畅的界面中记录研磨度、粉量、比例、时间、温度与评分，还可在记录饮品时直接按克称量咖啡豆或散叶茶估算咖啡因。内置配方、基于过往冲煮的智能建议、粉水比自动换算，以及支持一键保存焖蒸时间的实时计时器。

### 🧬 皮质醇 × 咖啡因模型
个人化半衰期模型预测咖啡因何时排出体外以及何时适合安睡。代谢校准支持可选的尼古丁因素，并提供可一键应用的个性化每日咖啡因上限建议。通常起床时间依据 Apple 健康睡眠数据自动推算（取最多 14 晚中位数），无需手动设置即可贴合你的真实作息。

### ❤️ 来自「健康」的 Body Insights
将咖啡因习惯与身体的真实感受和休息情况对照。睡眠相关性展示摄入量与睡眠时长的关联，静息心率相关性（Pro）关注心血管基线，而情绪打卡让你记录每杯饮品的感受，包括从 Apple 健康导入的记录。

### ⌚ Apple Watch、Siri 与控制中心
所有现代表盘都可显示「当前咖啡因」和「就寝预测」复杂功能。点击复杂功能即可一屏内记录默认饮品。无需打开应用，「嘿 Siri，记一杯咖啡」即可记录。皮质醇时段提醒会在合适的时刻提示你。在 iOS 18 及更高版本中，控制中心里的「记录咖啡」控制可一键记录默认饮品。

### 🤖 完全本地的 AI 洞察
Apple Intelligence 提供个性化的咖啡因点评，根据你的精力水平、时段与睡眠模式自动调整。AI 研究基础来自 [JudgeGPT 项目](https://github.com/aloth/JudgeGPT)。

### 🖥️ 适配 iPhone Duo、iPad 与 Mac 的自适应布局
为 iPhone Duo、iPad 和 Apple Silicon Mac 精心打造的多栏面板，覆盖今日、身体、记录、冲煮日志、历史和设置。宽屏今日页在代谢曲线下方扩展了睡眠影响卡片与 7 天一致性图表，身体与睡眠页面则以分栏视图并排展示睡眠相关性与静息心率。

### 🔒 Apple 生态整合与隐私
Apple 健康同步可将咖啡因写入 Apple 健康并读取睡眠与静息心率。可选的 iCloud 同步通过你的个人 iCloud 在 iPhone、iPad 与 Mac 间顺畅同步，CSV 导出让数据完全归你所有。所有计算与 AI 都在本地运行。无需账号，没有广告，没有追踪，零第三方 SDK；所有购买均由 Apple 直接处理，机构访问权限仅凭机构代码即可解锁 Pro。

## Pro 功能

| 功能 | 是否 Pro? |
|---|---|
| 冲煮日志与冲煮分析 | Pro |
| 静息心率相关性分析 | Pro |
| AI 洞察（Apple Intelligence） | Pro |
| 小组件自定义 | Pro |
| Apple 健康双向同步、情绪打卡与 CSV 导入/导出 | Pro |
| 90 天趋势、皮质醇曲线和个性化代谢校准 | Pro |
| 咖啡因记录、Smart Pour、收藏、7 天和 30 天趋势、睡眠预测与睡眠相关性、小组件、Apple Watch 表盘复杂功能和 Siri | 免费 |

*AI 洞察需要使用支持 Apple Intelligence 的设备，且已启用该功能并可使用设备端模型。*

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
轻点一下即可记录咖啡、茶或功能饮料，也可按克称量咖啡豆或散叶茶快速估算咖啡因。实时查看对今晚睡眠的影响，在「历史」中随时编辑或立即撤销。

<img src="screenshots/coffee-tea-caffeine-logging-interface-smart-predictions.png" alt="带饮品图标和智能睡眠预测的快速记录界面" width="400"/>

</td>
<td width="50%">

### 个性化代谢校准
按自身情况调整敏感度、半衰期、可选尼古丁因素、每日上限建议、睡眠阈值和皮质醇参数，让追踪更贴合你的身体。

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

### iPad 13" 与 Mac 仪表盘
扩展的今日视图在咖啡因曲线下方新增睡眠影响与 7 天一致性卡片。

<img src="docs/assets/gallery/08-ipad-13-dashboard.png" alt="Mindful Coffee 在 13 英寸 iPad 上的扩展今日仪表盘" width="400"/>

</td>
</tr>
</table>

## 隐私优先

预测在设备上计算。除非你开启私人 iCloud 同步，否则历史记录只保存在本机。查询优惠和验证组织代码时，我们不会收到你的咖啡因记录或健康数据。无需注册，没有广告或跟踪。

阅读完整的[隐私政策](https://github.com/aloth/mindful-coffee/blob/main/privacy_policy.md)。

## 资源

- 📖 [**常见问题**](./FAQ_zh-Hans.md) - 咖啡因科学、应用功能、问题排查 · 也有 [English](./FAQ.md) · [Deutsch](./FAQ_de.md) · [Español](./FAQ_es.md) · [Français](./FAQ_fr.md) · [Italiano](./FAQ_it.md) · [Português](./FAQ_pt-BR.md) · [Nederlands](./FAQ_nl.md) · [Svenska](./FAQ_sv.md) · [日本語](./FAQ_ja.md) · [한국어](./FAQ_ko.md) · [繁體中文](./FAQ_zh-Hant.md)
- 🔬 [**研究背景**](./RESEARCH_BACKGROUND.md) - 皮质醇模型背后的科学
- 🌍 **支持语言** - 完整本地化为英语、德语、西班牙语、法语、意大利语、葡萄牙语（巴西）、荷兰语、挪威语（书面挪威语）、瑞典语、日语、韩语、简体中文和繁体中文
- 🌐 [**官方网站**](https://mindfulcoffee.alexloth.com/)
- 🧘 **相关应用** - [Mindful Body](https://github.com/aloth/mindful-body) · [Trackless Links](https://github.com/aloth/trackless-links)

## 研究合作

如果你是从事时间生物学、睡眠科学或相关领域的研究者或学生，欢迎邮件至 `support@alexloth.com`。

## 反馈

- 🐛 [报告错误](https://github.com/aloth/mindful-coffee/issues/new?template=bug_report.md)
- 💡 [建议功能](https://github.com/aloth/mindful-coffee/issues/new?template=feature_request.md)

[![从 App Store 下载](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/cn/app/mindful-coffee-tracks-caffeine/id6742878005?platform=iphone)
