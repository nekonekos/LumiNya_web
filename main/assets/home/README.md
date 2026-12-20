# 首页图片素材说明

当前首页使用内置占位视觉，不需要预先放入任何图片。补充真实素材时，把图片放到本目录，然后修改 `main/index.json` 中对应字段即可，无需改动 `home.js` / `home.css`。

## 1. 头像

- 建议比例：正方形（当前素材为 `1028 × 1027`），展示时会居中裁切。
- 格式：优先加载 WebP，同时提供 PNG 作为不支持 WebP 或加载失败时的回退。
- 当前文件：`avatar.webp`、`avatar.png`

```json
"avatar": "./assets/home/avatar.webp",
"avatarFallback": "./assets/home/avatar.png",
"avatarAlt": "LumiNya 的头像"
```

- `avatar`：优先使用的 WebP 地址。
- `avatarFallback`：PNG 回退地址；留空时只使用 `avatar`。
- 两项都留空或都加载失败时，显示内置的猫猫头像占位图。

## 2. 作品封面

- 建议比例：16:10（例如 `1200 × 750`），展示时会居中裁切。
- 建议格式：WebP / JPG / PNG，单张不超过 800 KB，宽度不超过 1600px。
- 命名示例：`work-shop.webp`、`work-blog.webp`、`work-lumicraft.webp`

在 `sections` 中 `type: "works"` 的 `items` 里补上：

```json
"cover": "./assets/home/work-shop.webp",
"coverAlt": "LumiNya Shop 首页截图"
```

## 说明

- 字段留空（`""`）或图片加载失败时，会自动显示猫爪主题占位图，不会出现裂图。
- 暂不支持在本仓库内自动压缩图片；请先导出为网页可用的尺寸与格式。
- 如需新增作品卡片，复制一个 `items` 对象并修改标题、简介、标签、`link`、`cover` 即可。
