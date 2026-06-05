# 时光回声

给老人使用的老歌 MV 中转站网页。

## 当前架构

- 网页只保存歌曲目录和跳转链接。
- 不在网页或 App 内存储 MV 文件。
- 不做下载功能，减少空间占用和维护成本。
- 点击歌曲卡片后，打开外部可观看页面。
- 如果某首歌还没有填写准确链接，会自动跳到“歌名 + 歌手 + MV”的搜索页。

## 歌曲数据

歌曲目录放在 `mv-catalog.json`。

每首歌可以这样配置：

```js
{
  id: "shanghai",
  title: "上海滩",
  artist: "叶丽仪",
  mvUrl: "https://example.com/video-page",
  lyrics: [],
  keywords: ["上海滩", "叶丽仪", "电视剧"],
  features: ["电视剧", "女声", "经典"]
}
```

`mvUrl` 为空时，页面会自动生成搜索链接。

找歌 Agent 会使用 `title`、`artist`、`keywords`、`features` 做匹配。以后加歌时，建议把老人可能会说出的线索写进 `keywords` 或 `features`，例如“妈妈”“红军”“祖国”“草原”“女声”“合唱”。

现在已经录入首批 20 首 MV 入口。以后增加歌曲时，只要继续在 `mv-catalog.json` 数组末尾追加对象，并把 `order` 序号顺延即可。

## 后续扩展

- 把 `songs` 拆成单独的 `mv-catalog.json`。
- 支持按歌手、年代、戏曲/电视剧主题曲分类。
- 给家属增加一个简单管理页，用来批量录入和校验链接。

## 找歌 Agent

- 当前目标是“说歌名 / 说一句歌词”找歌。
- 浏览器会把语音转成文字，再匹配 `title`、`artist`、`keywords`、`features`。
- 纯哼旋律不属于当前 Web Speech API 能稳定完成的能力。
- 真实语音识别需要 HTTPS 环境；局域网 HTTP 只能查看界面和跳转流程。
- 微信内置浏览器可能无法识别，建议在 Safari 或 Chrome 中打开。
