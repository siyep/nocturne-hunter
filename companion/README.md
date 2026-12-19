# Nocturne Hunter · 后台配套（可选）
此目录不是 SDK 安装包。前台主题不注入后台。只有后台支持自定义 CSS 时，才在独立测试环境同目录托管并引用 admin-companion.css 和图片。根元素增加 data-nocturne-admin="dark" 或 "light"，随自有配色切换。默认匹配 .panel、.card、.sidebar，也可给容器加 .nh-glass，按实际后台 DOM 调整选择器。移除根属性即可停用。未在线上后台测试。
