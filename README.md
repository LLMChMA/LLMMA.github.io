# Chang Ma 学术主页

这是可自行编辑、可部署到 GitHub Pages 的个人学术主页。页面保留 [Da Li 主页](https://dali936.github.io/) 当前的紧凑排版：顶部导航、左侧简介与右侧头像、Recent News 面板和带缩略图的论文列表。背景固定为白色，使用本地 Lato 字体，适配手机屏幕。

已根据你的 [Google Scholar](https://scholar.google.com/citations?user=m13FhsAAAAAJ&hl=en) 填入 Chang Ma、Shenzhen University、AI4Sci，以及三篇论文的完整作者、年份和可核实链接。头像使用你的 Scholar 小猫头像；PIT 和 ESD 配图是标注为 “Topic illustration” 的原创主题示意图。资料核对日期为 **2026 年 12 月 8 日**；核对依据与限制见 [SOURCES.md](SOURCES.md)。

## 立即预览

解压完整项目后，双击 `dist/index.html` 即可查看已经生成的主页。请保留 `dist` 里的全部文件和目录。

如需边编辑边预览，安装 [Node.js](https://nodejs.org/) 20 或更新版本，在项目文件夹中打开终端，执行：

```sh
npm run build
npm run check
npm run preview
```

浏览器打开 <http://127.0.0.1:4173/>。停止预览时，在终端按 `Ctrl+C`。

项目没有第三方运行依赖，不需要执行 `npm install`。修改内容后重新运行 `npm run build`，再刷新网页。

`npm run check` 检查论文必需字段、本地链接与资源、图片替代文字和相对路径。它不会联网验证外部出版页面，也不能替代浏览器中的实际查看。

## 编辑内容

常用文件如下：

| 文件或目录 | 用途 |
| --- | --- |
| `data/site.json` | 修改个人资料、论文和新闻 |
| `assets/img/` | 存放头像和论文图片 |
| `assets/css/` | 调整字体大小、间距和颜色 |
| `scripts/build.mjs` | 将资料生成静态网页 |
| `dist/` | 生成结果；部署这个目录的内容 |
| `.github/workflows/` | GitHub Pages 自动构建与部署配置 |

先在 `data/site.json` 修改文字，保留现有字段结构、双引号和逗号。论文作者按原顺序填写；不要把不同版本的作者列表合并。完成后运行：

```sh
npm run build
npm run check
```

常用资料字段：

| 字段 | 修改方式 |
| --- | --- |
| `profile.name`、`profile.affiliation`、`profile.researchInterest` | 姓名、单位与兴趣关键词 |
| `profile.biography` | 每个字符串是一段简介，保留数组结构 |
| `profile.role` | 职位或在读身份；未填写时为 `null`，不显示 |
| `profile.email` | 填完整邮箱地址，不添加 `mailto:`；`null` 时隐藏 Email |
| `profile.github` | 填个人 GitHub 的完整 HTTPS 地址；`null` 时隐藏 |
| `profile.cv` | 填 CV 文件相对路径或 HTTPS 地址；`null` 时隐藏 |
| `profile.photo`、`profile.photoAlt` | 头像相对路径与描述文字；照片设为 `null` 时显示明确占位 |
| `papers` | 论文列表；作者数组保持正确顺序，`displayVenue` 为显示简称 |
| `news` | 新闻列表，按希望显示的顺序排列；主页显示前三条 |

网页中的 About、Publications 和 News 是三个独立页面，由同一份资料生成。不要只改 `dist` 里的文字，否则下次构建会覆盖这些修改。

如需替换头像，可直接用自己的正方形照片替换 `assets/img/portrait.jpg`，同时修改 `profile.photoAlt`。也可以添加新图片，再把 `profile.photo` 改成相应路径。CV 文件可放在 `assets/pdf/cv.pdf`，并将 `profile.cv` 设为 `"assets/pdf/cv.pdf"`。构建会复制整个 `assets` 目录。

学历、职位、个人经历、CV 等未能公开确认的资料没有编造。请按实际情况补充相应空值或占位文字；没有内容的可选链接可以继续留空。Google Scholar 的验证邮箱域名不等于完整邮箱地址，不能据此猜测联系人邮箱。

## 部署到 GitHub Pages

推荐使用项目附带的 GitHub Actions 工作流，以后只需在 GitHub 上编辑资料并提交，网页就会重新生成。

1. 登录 GitHub，创建仓库并使用 `main` 分支。个人主站可命名为 `你的用户名.github.io`；也可以使用普通仓库名，例如 `academic-homepage`。如使用其他分支名，需修改 `.github/workflows/pages.yml` 中的 `branches`。
2. 把**项目文件夹内的源码文件**上传到仓库根目录，包含 `data`、`assets`、`scripts`、`package.json`、许可文件和隐藏目录 `.github`。不要再套一层 `chang-ma-homepage` 文件夹。`.openai` 是附加预览托管的配置，部署到 GitHub Pages 不需要上传。
3. 打开仓库 **Settings → Pages**，在 **Build and deployment → Source** 选择 **GitHub Actions**。
4. 打开 **Actions**，查看 Pages 工作流。若尚未运行，可使用工作流页面的 **Run workflow**，或提交一次资料修改触发运行。
5. 工作流成功后，在 **Settings → Pages** 查看实际网址。

个人主站通常为 `https://你的用户名.github.io/`；普通仓库通常为 `https://你的用户名.github.io/仓库名/`。页面使用相对资源路径，可在这两种路径下运行。使用支持免费 Pages 的公开仓库即可；私有仓库的 Pages 可用性取决于 GitHub 账户方案。

### 手动上传静态文件

若不使用自动构建，也可以在本地运行 `npm run build` 后，将 **`dist` 里面的内容**上传到发布仓库根目录，包含 `.nojekyll`。在 **Settings → Pages** 中选择 **Deploy from a branch**，指定该分支和 `/ (root)`。每次改动后，都需要重新构建并上传。

请勿混用两种发布方式：使用自动工作流时上传完整源码；使用手动静态发布时上传生成的 `dist` 内容。

## 设计与许可

参考站由 Jekyll 和 al-folio 构建，并使用自定义的 `academic` 布局。本项目复用其布局与样式，采用 Node.js 生成静态 HTML，不需要安装 Ruby 或 Jekyll。

请保留项目中的 MIT 许可、Lato 字体的 OFL 许可和来源署名。PSFT 论文缩略图来自共同作者的公开仓库。其余素材的来源及说明见 [SOURCES.md](SOURCES.md)。

## 常见问题

- **修改后页面没变**：先运行 `npm run build`，然后刷新浏览器；GitHub 上则检查 Actions 是否成功。
- **图片不显示**：确认图片已上传，路径与文件名大小写完全一致，并使用项目相对路径。
- **GitHub Pages 返回 404**：确认发布源设置正确、工作流已经成功，且访问的是 Settings → Pages 给出的实际地址。
- **论文链接需要机构访问**：ACM、IEEE 的全文可用性由出版方决定；主页保留论文 DOI 或出版页面链接。
- **想增加新论文**：在 `data/site.json` 中复制一个现有论文条目的结构，替换为已核实的信息，再重新构建。
