# 资料来源与核对记录

核对日期：**2026 年 12 月 8 日**。以下记录说明页面资料如何确定，以及哪些字段仍需本人补充。

## 个人资料

来源：[用户提供的 Google Scholar](https://scholar.google.com/citations?user=m13FhsAAAAAJ&hl=en)。

| 字段 | 公开资料 |
| --- | --- |
| 姓名 | Chang Ma |
| 单位 | Shenzhen University |
| 兴趣关键词 | AI4Sci |
| 验证邮箱域名 | mails.szu.edu.cn；这不是完整邮箱地址 |
| 论文数量 | 本次访问时为三篇 |
| Scholar 头像 | 蓝色背景的小猫自定义头像；不是本人肖像，也不是 Google 默认头像 |

不从姓名、单位或论文推测中文姓名、学历、年级、职位、个人经历或 CV。简介中对研究主题的概括仅来自下列论文内容。未确认的个人资料保留为空值或明确的占位内容。

## 三篇论文

### Point-Selection Fine-Tuning Framework for Robust Point Cloud Classification

- 作者顺序：**Da Li, Chang Ma, Dongfu Yin**。
- 当前 Scholar 对应版本：arXiv:2607.19711，2026；arXiv 显示提交日期为 2026 年 7 月 22 日。
- DOI：[10.48550/arXiv.2607.19711](https://doi.org/10.48550/arXiv.2607.19711)。
- [arXiv 摘要页](https://arxiv.org/abs/2607.19711)、[arXiv HTML](https://arxiv.org/html/2607.19711)、[代码仓库](https://github.com/CVChMA/PSFT)。
- arXiv 正文注明 Da Li 与 Chang Ma 共同贡献。这是用户与 Da Li 共有的论文。

[Da Li 主页](https://dali936.github.io/) 将此文列为 PRCV 2026，并发布了录用消息；本次未取得独立的会议正式论文记录。因此，将“arXiv 预印本”作为可直接核实的版本信息，PRCV 信息应理解为合作作者主页的报告，不据此编造会议卷号、页码或会议 DOI。

检索中也出现了同题的较早 SSRN 记录，作者数量与当前 arXiv 版本不同。本项目使用用户 Scholar 指向的三作者版本，没有混合不同版本的作者名单。

### PIT: A Novel Toothbrush Providing Real-Time and Robust Plaque Indication During Brushing

- 作者顺序：**Kaixin Chen, Junfan Xiang, Wanying Tan, Keyu Chen, Yaqiong Luo, Chang Ma, Kaishun Wu, Lu Wang**。
- 会议：Proceedings of the 23rd Annual International Conference on Mobile Systems, Applications and Services，MobiSys 2025。
- 页码：15–27。
- DOI：[10.1145/3711875.3729124](https://doi.org/10.1145/3711875.3729124)。
- [ACM 出版页面](https://dl.acm.org/doi/10.1145/3711875.3729124)、[Crossref 记录](https://api.crossref.org/works/10.1145%2F3711875.3729124)、[Semantic Scholar 记录](https://www.semanticscholar.org/paper/f41720008e79a2fb5e431c1417d4fe8a97f1b963)。

标题、作者顺序、会议、年份与页码通过 Scholar 和 Crossref 出版元数据核对。简介依据公开摘要概述其实时菌斑可视化与刷牙场景，没有新增实验结果。Semantic Scholar 的作者连字符写法与 Crossref 有差异，展示采用 Crossref 的姓名写法。

### Calibration of Air Electrostatic Discharge Circuit Model with Long Short-Term Memory Network

- 作者顺序：**Chang Ma, Yang Jiang**。
- 会议：2025 IEEE International Workshop on Radio Frequency and Antenna Technologies，iWRF&AT 2025。
- 页码：602–607。
- DOI：[10.1109/IWRFAT65352.2025.11102835](https://doi.org/10.1109/IWRFAT65352.2025.11102835)。
- [IEEE 出版页面](https://ieeexplore.ieee.org/document/11102835/)、[Crossref 记录](https://api.crossref.org/works/10.1109%2FIWRFAT65352.2025.11102835)。

标题、作者顺序、会议、年份与页码通过 Scholar 和 Crossref 出版元数据核对。第二作者采用出版方记录中的 Yang Jiang；部分聚合站显示为反向姓名 Jiang Yang。本次未取得可核查的完整摘要或全文，页面简介仅重述标题中的研究内容，不添加模型结构、数据规模、准确率或性能结论。

## 布局和原始模板

- [参考网站](https://dali936.github.io/)
- [参考网站源代码](https://github.com/Dali936/dali936.github.io)
- [自定义布局 academic.liquid](https://github.com/Dali936/dali936.github.io/blob/main/_layouts/academic.liquid)
- [主页布局 about.liquid](https://github.com/Dali936/dali936.github.io/blob/main/_layouts/about.liquid)
- [原始 academic.css](https://github.com/Dali936/dali936.github.io/blob/main/assets/css/academic.css)
- [原始上游 al-folio](https://github.com/alshedivat/al-folio)

参考站目前使用 al-folio/Jekyll 仓库内的定制紧凑布局，并非 al-folio 当前默认示例。该布局于 2026 年 11 月 29 日引入，提交为 `44c9eab8347428d72f73891b83e311b61b1453cd`；核对时样式对应提交为 `a3caa13ddb3c54171f04ab0bbc757a6fe2c506b7`。

本项目保留其主要比例和排版：800px 最大内容宽度、Lato 字体、右上导航、32% 头像列、浅灰新闻区、172px 论文图列，以及 704px / 544px / 372px 的响应式断点。固定白色背景，移除随系统切换的深色主题。个人资料和论文长度不同，实际页面总高度会随内容变化。

## 素材与许可

| 素材 | 来源与说明 |
| --- | --- |
| 布局与 CSS | Da Li 仓库及 al-folio；[MIT 许可](https://github.com/Dali936/dali936.github.io/blob/main/LICENSE)，Copyright (c) 2025 Maruan Al-Shedivat |
| Lato 字体 | 参考仓库的本地 regular、bold、italic 字体；[SIL Open Font License 1.1](https://github.com/Dali936/dali936.github.io/blob/main/assets/fonts/lato/OFL.txt) |
| PSFT 缩略图 | [参考仓库中的 psft.png](https://github.com/Dali936/dali936.github.io/blob/main/assets/img/publication_preview/psft.png)，对应共同论文；仓库附 MIT 许可，未发现单独的图片许可说明 |
| Scholar 自定义头像 | [用户 Scholar 的公开头像](https://scholar.googleusercontent.com/citations?view_op=medium_photo&user=m13FhsAAAAAJ&citpid=1)，仅用于用户自己的主页；图片内容为小猫 |
| PIT、ESD 主题示意图 | 本项目原创 SVG，分别为 `assets/img/pit.svg` 与 `assets/img/esd.svg`；页面明确标注 “Topic illustration”，不作为论文原图、实验结果或具体系统结构 |

请保留已附带的完整 MIT 和 OFL 许可，以及页面中的来源署名。没有复制 Da Li 的头像、个人简介、邮箱或无关论文。本项目是静态 HTML 实现，页脚不会声称由 Jekyll 驱动。

## 核对范围

本次核对覆盖上述公开资料与论文元数据。ACM 页面访问遇到验证页面，IEEE 页面未返回可用正文，因此通过 DOI 对应的 Crossref 记录核实出版信息。出版方页面或 PDF 的访问权限可能因机构订阅和网络环境而异。

Scholar 引用数和 h-index 会变化，主页未把本次读取的统计值写成永久信息。以后新增论文、变更单位或补充个人信息时，请同步更新 `data/site.json`。
