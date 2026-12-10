<div align="center">
<img src="data/logo.png" alt="Token Framework" height="120" width="120"><br>
<h1>Token Framework · 背单词应用框架</h1>
<p>🔥 <b>本地优先的背单词应用纯代码框架，不带任何词库数据，功能完整可运行！</b></p>
<img alt="GitHub release" src="https://img.shields.io/github/v/release/yjh9999/Token-framework?style=flat-square&color=f8a5c2">
<img alt="Platform" src="https://img.shields.io/badge/Platform-Android%20%7C%20Web-b8e994?style=flat-square&color=badc58">
<img alt="License" src="https://img.shields.io/badge/License-MIT-ffeaa7?style=flat-square">
<br><br>
</div>

<h1>📑 项目功能</h1>

<details>
<summary>功能清单，快速了解框架能力（点击展开）</summary>
<ul><b>学习</b>
<li>✅ 学习卡片：艾宾浩斯遗忘曲线复习（20 分钟 / 1 / 3 / 7 / 15 / 30 天 + 难度系数动态调整）</li>
<li>✅ 每日任务：新词 + 到期复习，支持复习上限与「先复习后新词」</li>
<li>✅ 评级三态（遗忘 / 模糊 / 掌握）驱动复习调度</li>
</ul>
<ul><b>速记 / 课程</b>
<li>✅ 速记模式：三态标记、遮罩自测（隐中文 / 隐英文）、随机打乱、分页词数可调</li>
<li>✅ 课程模式：按教材单元组织的背诵板块</li>
</ul>
<ul><b>测验</b>
<li>✅ 选择 / 拼写多题型，答对自动进入下一题</li>
<li>✅ 进度随时保存退出，可继续或覆盖重开</li>
</ul>
<ul><b>词库与数据</b>
<li>✅ 自定义词书导入：Excel / JSON，字段自动映射与词性识别</li>
<li>✅ 合并词库、词库筛选搜索、词条详情展示</li>
<li>✅ 学习统计：打卡、记忆保持率、学习时长图表</li>
<li>✅ 纯本地存储（localStorage），数据导出 / 导入备份</li>
</ul>
<ul><b>其他</b>
<li>✅ 粉樱主题深浅双模式，全站思源宋体</li>
<li>✅ 云端同步（Supabase，可选，未登录完全离线可用）</li>
<li>✅ Capacitor 一键打包 Android</li>
</ul>
</details>

<h1>🚀 快速开始</h1>

```bash
# 网页版：任选一种静态服务器（不要用 file:// 打开）
python -m http.server 8080
# 浏览器访问 http://127.0.0.1:8080/index.html
```

内置少量示例词演示完整流程；正式使用请导入自己的词书（设置 → 词书管理）。

<h1>📲 安装包</h1>

前往 [**Releases**](https://github.com/yjh9999/Token-framework/releases) 下载不含词库数据的 APK，安装后自行导入词书。

<h1>📚 数据说明</h1>

- 本仓库**不内置任何词库 / 教材 / 真题数据**，`data/` 下仅含格式演示用的示例文件；
- 自定义词书支持 Excel / JSON 导入（单词 / 音标 / 词性 / 释义 / 例句列自动识别）；
- 也可自行接入公开词典 API。

<h1>🛠 从源码构建</h1>

仓库根目录即网页源码，`android/` 为标准 Capacitor 壳工程（Capacitor 7，`com.cheri.token`）。

```bash
node tools/prepare-web.mjs                    # 复制网页文件到 android 壳资产目录
cd android && gradle assembleRelease          # 打包 APK
```

- 版本号唯一来源：`app.js` 的 `APP_VERSION`，需同步修改 `android/app/build.gradle` 的 `versionCode / versionName`
- 发布签名与 `android/keystore.properties` 不进仓库，构建前自行准备

<h1>☁️ 云端同步（可选）</h1>

1. 在 [Supabase](https://supabase.com) 新建项目，SQL Editor 执行 `supabase-setup.sql`；
2. Authentication → 关闭 Confirm email；
3. 项目 URL 与 publishable key 填入 `sync.js` 顶部。

<h1>⚠️ 声明</h1>

本项目为应用代码框架，仅供学习研究；请自行准备词库数据并遵守数据来源的版权要求。
