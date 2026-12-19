# 吸血鬼猎人D · Nocturne Hunter 1.0.0
Adam 自用的边疆巡夜录，id nocturne-hunter。使用 DStatus 官方 React 脚手架及 Theme SDK v1，四页均由 SDK 提供数据。地域纹章、左手感知、火漆、剑脊为自绘矢量与样式。远景和人物为独立生成的静态 AI 插画，不含原画或剧照。非官方作品，无原作授权或关联声明。代码 MIT，名称及相关原作权利归各自权利人。三网延迟沿用 SDK 口径，掌心波形只表示状态，不是延迟图。

围绕《吸血鬼猎人D》哥特月夜氛围的原创致敬设计：猎人与城堡高清主图、全页背景与节点排布贴合原著世界观，深/浅自由切换，PC 与移动端分别优化排版。

![深色](screenshots/dark1440.png)

![浅色](screenshots/light1440.png)

![移动端深色](screenshots/dark390.png)

## 直接下载使用

下载 [`nocturne-hunter-1.0.0.zip`](nocturne-hunter-1.0.0.zip)，在 DStatus 面板「主题管理」上传 zip 包即可安装（要求 DStatus ≥ 2.26.12.009）。SHA-256（可选校验）：`61aca1718aa1c0e77cf27eaf718d9f3d9cd448eaa62630dace970d19eed904c9`

后台配套见 `companion/`（壁纸+样式说明）。

## 图片版权合规

全部图片为原创生成插画与自绘矢量，不使用原画、剧照或官方素材；本主题为非官方致敬设计，与原作权利人无关联。
 
## 本地验证
Node 22，npm ci，npm run build，npm run check，npm run pack，npm run budget。
安装 Chromium 并将 DSTATUS_CHROME_PATH 指向浏览器，执行 npm run check:browser、node scripts/preview.cjs、npm run bench。后两者复用锁定版本 CLI 的本地沙盒，无面板登录。每种配色、每个视口分别使用 5 个新浏览器上下文采集 LCP，不模拟真实设备或公网。
 
## 预览
只有 out/nocturne-hunter-1.0.0.zip 用于主题预览。后台配套见 companion，不随前台注入。自动、深色、浅色由 SDK 保存；蓝宝石按钮切换节能覆盖，再按恢复后台设置。支持关闭微尘、火漆、顶栏玻璃及调整插画画质。火漆为 14/7/3 天三级。节点列表按实有节点排版，桌面 15 台为 3 列 5 行，手机单列。
 
public/art 中已含所有成品。需要修改插画时可选安装 npm install --no-save --package-lock=false sharp，执行 node scripts/encode.cjs 后将 public/art/watch-lg.avif 同步复制为 companion/watch.avif。档位上限每张 2/12/80 KB，省流或 2G 只取预览。后台壁纸不进入主题请求。
