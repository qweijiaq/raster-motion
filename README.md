# Raster Motion

一个可以直接上手试的动效组件库。先看演示，再移动鼠标或用键盘接手操作。在同一个详情面板里可以慢放、比较动效、查看适用场景和复制实现代码。

[首页精选](http://127.0.0.1:4527/) · [完整目录](http://127.0.0.1:4527/collection) · [六个专题](http://127.0.0.1:4527/topics)

## 本地运行

项目基于 Next.js 15、React 19 和 TypeScript。已在 Node.js 22.14、pnpm 11.9 下验证。生成下载包需要系统提供 `zip` 命令，运行交互测试还需要本机安装 Google Chrome。

```sh
pnpm install --frozen-lockfile
pnpm run build:kits
pnpm dev -H 127.0.0.1 -p 4527
```

打开 [127.0.0.1:4527](http://127.0.0.1:4527/)。首页有 108 个精选案例，搜索和完整目录覆盖 209 个案例。

首次开发时先运行 `build:kits`，以便专题源码包和组件素材包可以直接下载。修改相关源码或素材后，重新生成下载包即可。生产构建会自动执行这一步。

### 生产预览

先停止同目录中的开发服务，再运行以下命令。

```sh
pnpm run lint
pnpm run build
pnpm start -H 127.0.0.1 -p 4527
```

## 从一个组件开始

打开[选择框](http://127.0.0.1:4527/#case-simple-select)，切换到「120 项」，展开选项后按 End，再按回车。重新展开，按 Home 和 Esc，检查已确认的值是否保留。

在「代码」里可以复制完整示例。选择框还提供受控的 `Select` 组件，父组件通过 `options`、`value` 和 `onChange` 管理选择。只取「动效 CSS」时，键盘导航、焦点恢复和状态更新仍需由宿主实现。需要图片或音频的案例可以下载示例素材，解压到应用的 `public/` 下，保留 `plates/` 路径。

### 内容增多时

下列案例都有第三个场景。切换场景即可试用，不需要手动调整参数。

| 案例 | 可验证的行为 |
| --- | --- |
| [工具分组](http://127.0.0.1:4527/#case-tool-cluster) | 18 个工具分为三组，选中「页码」再打开，仍停在「页面」组 |
| [标签页](http://127.0.0.1:4527/#case-standard-tabs) | 在 24 栏之间用方向键、Home 和 End 切换，指示条跟随选中项 |
| [选择框](http://127.0.0.1:4527/#case-simple-select)与[可搜索下拉框](http://127.0.0.1:4527/#case-option-search) | 在 120 项中定位、搜索和确认末项 |
| [确认弹窗](http://127.0.0.1:4527/#case-confirm-dialog)与[侧边抽屉](http://127.0.0.1:4527/#case-side-drawer) | 滚动 24 段说明或选择第 60 章，检查底部操作和返回焦点 |
| [手风琴](http://127.0.0.1:4527/#case-faq-panel)与[面包屑](http://127.0.0.1:4527/#case-breadcrumb) | 展开第 12 条回答，从 12 层路径跳回中间层级 |
| [折叠标签](http://127.0.0.1:4527/#case-tag-fold)与[循环看图](http://127.0.0.1:4527/#case-loop-gallery) | 展开 48 个标签中的隐藏项，在 60 张图的首尾之间切换 |

## 专题

每个专题把相关组件放在一个能从头用到尾的场景里。进入「拆解」查看交互细节，进入「源码」查看实现或下载独立的 Vite 项目。

| 专题 | 可以尝试的操作 |
| --- | --- |
| [字与留白](http://127.0.0.1:4527/topics/markdown) | 导入 Markdown，阅读、批注、定位源码，查看 57 个排版与交互样张 |
| [光与影](http://127.0.0.1:4527/topics/photography) | 导入照片，在网格与单图间切换，挑选并放映 |
| [声音的形状](http://127.0.0.1:4527/topics/music) | 导入音频，拖动播放进度，调整队列顺序 |
| [动效解剖室](http://127.0.0.1:4527/topics/anatomy) | 慢放、反向和逐帧比较同一动作 |
| [数字的秩序](http://127.0.0.1:4527/topics/data) | 从全年阅读记录下钻到月份，核对数据变化 |
| [填写的艺术](http://127.0.0.1:4527/topics/forms) | 选择场次、校验输入、返回修改并导出示例票 |

解压专题包后，在含有 `package.json` 的目录中执行 `npm install` 和 `npm run dev`。执行 `npm run build` 可单独验证该专题的类型和构建。

## 验收

保持本地服务运行，在另一个终端进入仓库根目录。下列浏览器脚本默认访问 4527 端口，使用 Playwright 和临时 Chrome 配置。

| 命令 | 检查内容 |
| --- | --- |
| `pnpm run lint` | TypeScript 类型检查，实际执行 `tsc --noEmit` |
| `pnpm run check:density` | 10 个案例的窄屏浅色、宽屏深色操作，以及六个专题的内容和源码操作 |
| `node scripts/check-tours.cjs` | 209 个案例的默认演示步骤和事件，结果写入 `tour-check.json` |
| `node scripts/check-essentials.cjs` | 常用控件的手动操作路径和移动端深色布局 |
| `node scripts/check-handoff.cjs` | 搜索、收藏迁移、详情历史、复制内容和移动端定位 |
| `node scripts/check-topics.cjs` | 摄影、音乐、动效、数据和表单的完整交互 |
| `node scripts/check-markdown.cjs` | 阅读位置、查找、批注、导入导出及草稿恢复 |
| `node scripts/check-markdown-studio.cjs` | 时间轴、慢放、对照阅读和减少动态效果 |
| `node scripts/check-article-formats.cjs` | 正文格式、引用、代码、公式和嵌套折叠 |

`check:density` 支持 `ONLY=cases` 或 `ONLY=topics` 分开执行。专题样本包括 57,997 个字符的 Markdown、60 张照片和 1 个损坏文件、82 条音频的队列及长表单输入。数据和动效专题检查末项拆解、文件切换和代码复制，内部示例数据保持不变。

媒体测试重复使用站内素材，复制测试截获写入文本。全库默认演示与高密度样本分开检查。低内存真机、大批高清原片和其余案例的极端数据仍需另外验证。

## 代码位置

| 路径 | 负责内容 |
| --- | --- |
| [src/lib/motion-registry/](src/lib/motion-registry/) | 案例注册、分类、场景、搜索别名和代码生成 |
| [src/components/demos/](src/components/demos/) | 案例实现、演示光标与手动接管 |
| [src/components/detail/](src/components/detail/) | 详情面板、动效对照与代码交付 |
| [src/components/ui/](src/components/ui/) | 共享交互控件 |
| [src/app/topics/](src/app/topics/) | 专题页面、拆解与源码视图 |
| [scripts/build-kits.cjs](scripts/build-kits.cjs) | 从站内源码和素材生成 `public/kits/` 下载包 |
| [scripts/](scripts/) | 构建和浏览器验收脚本 |
