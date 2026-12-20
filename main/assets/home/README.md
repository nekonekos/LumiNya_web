# 首页图片素材说明

替换首页图片时，把素材放到本目录，然后修改 `main/index.json` 中对应字段即可，无需改动 `home.js` / `home.css`。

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

- 比例：16:10，当前尺寸为 `800 × 500`，展示时会居中裁切。
- 格式：优先加载 WebP，同时提供 PNG 作为不支持 WebP 或加载失败时的回退。
- 当前文件：
  - `work-shop.webp` / `work-shop.png`（LumiNya Shop 首页）
  - `work-config.webp` / `work-config.png`（LumiNya VS code 文件展示首页）
  - `work-lumicraft.webp` / `work-lumicraft.png`（LumiCraft 主菜单）

在 `sections` 中 `type: "works"` 的 `items` 里补上：

```json
"cover": "./assets/home/work-shop.webp",
"coverFallback": "./assets/home/work-shop.png",
"coverAlt": "LumiNya Shop 首页截图"
```

- `cover`：优先使用的 WebP 地址。
- `coverFallback`：PNG 回退地址；留空时只使用 `cover`。
- 两项都留空或都加载失败时，显示内置的封面占位图，不会出现裂图。

## 说明

- 当前封面由 Playwright 在对应页面默认首屏加载完成后截取 `1600 × 1000`，再缩放到 `800 × 500` 并导出为 WebP / PNG。
- 建议保持 WebP 单张约 40–100 KB、PNG 单张不超过 800 KB；替换素材时请同时导出两种格式。
- 如需新增作品卡片，复制一个 `items` 对象并修改标题、简介、标签、`link`、`cover`、`coverFallback`、`coverAlt` 即可。
