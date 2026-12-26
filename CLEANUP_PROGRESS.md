# 代码库清理进度

分支 `chore/codebase-cleanup`，起点 `4a2a5fa9`（2026-12-25）。清理期间不推送、不合并、不改写历史。
会话中断或上下文压缩后，先读本文件再继续。

## 当前阶段

全部阶段已完成。分支已于 2026-12-25 快进合并到 `main`，并推送上线。B 级清单等用户决定。

## 最终验收（2026-12-25，提交 `5e9b69b5`）

移走旧的 `node_modules`、`.next`、`generated` 后从零安装，再跑 `pnpm predeploy`。

| 检查                                       | 基线                | 清理后                                                                   |
| ------------------------------------------ | ------------------- | ------------------------------------------------------------------------ |
| 干净安装、生成索引零差异                   | 通过                | 通过                                                                     |
| 类型检查、lint                             | 通过                | 通过                                                                     |
| 内容检查与各项审计                         | 0 error / 0 warning | 0 error / 0 warning                                                      |
| 单元测试                                   | 479 个文件、4348 项 | 479 个文件、4336 项（少 12 项，是随死函数删除的自测）                    |
| 生产构建                                   | 405 个静态页        | 405 个静态页                                                             |
| 渲染、OG、函数、体积审计                   | 通过                | 通过；共享 CSS 24.7 → 24.3 KB，其余持平                                  |
| Lighthouse 5 页、发布冒烟                  | 通过                | 5 页通过；32 项通过                                                      |
| 站点地图全量访问                           | 未做                | 5672 个页面与接口全部 200，不存在的地址返回 404                          |
| 真实浏览器打开受影响页面                   | 未做                | 48 个页面，仅 `/economics/concepts/gdp` 报水合错误，线上起点版本同样必现 |
| 相关端到端用例（15 个文件，桌面 Chromium） | 见夜间结果          | **未运行**：排队 30 分钟仍被其他项目的重型任务占用                       |

没有运行：除发布冒烟外的端到端用例（含上面 15 个文件和手机视口）、WebKit 专项、物理运行时专项、真机 Safari、部署。

## 基线（起点提交，清理前）

起点提交在 GitHub Actions 的 CI 运行 51795814433 全部通过（质量、构建、部署三个 job），本机又单独跑了安装、类型检查、lint、内容检查和各项审计，结果一致。

| 检查                                           | 结果                                                  |
| ---------------------------------------------- | ----------------------------------------------------- |
| 安装、类型检查、lint                           | 通过，0 error / 0 warning                             |
| 内容检查与六项审计                             | 通过，0 error / 0 warning                             |
| 单元测试                                       | 479 个文件、4348 项全部通过（取自 CI）                |
| 生产构建                                       | 通过，405 个静态页（取自 CI）                         |
| 渲染、OG、函数、体积审计，Lighthouse，发布冒烟 | 通过（取自 CI）                                       |
| 夜间全量端到端（运行 51820194507）             | **基线原有失败**：8 失败、3 不稳定、13 跳过、558 通过 |

夜间端到端原有的 11 个失败或不稳定用例：`chinese-math.spec.ts` 6 个（桌面与手机各 3）、`physics-rendering.spec.ts` 3 个、`home-opening-questions.spec.ts` 1 个、`knowledge-graph-tour-url.spec.ts` 1 个。

## 扫描方法

1. knip 5.x，装在会话临时目录，对受跟踪代码的导出副本运行，没有改动项目依赖。
2. 自写引用图（TypeScript AST）：文件可达性加导出级存活分析，覆盖 import、dynamic import、require、vi.mock、`new URL`。
3. `tsc --noUnusedLocals --noUnusedParameters`：38 处。
4. 全仓库分词索引：标识符、CSS 类名、自定义属性、资源文件名。
5. `git log -S`：每个候选何时失去引用。

第二轮由两个只读子代理完成，只拿到候选清单，目标是证明候选仍在使用。

## 已检查的目录

`app` `components` `subjects` `lib` `scripts` `e2e` `types` `content`（代码、数据、资源）`content-assets` `public` `assets` `patches` `docs` `.github` `.husky` 及根目录配置。`reference/` 按 `CLAUDE.md` 第 10 节禁止删除，整体列为 C 级。

## 候选清单与两轮证据：文件

第一轮（R1）证据代号：G 引用图不可达；K knip 报告未使用；T 全仓库分词搜索无其他出现；H 历史显示的失联时间。
第二轮（R2）是独立子代理按路径、别名、再导出、字符串、目录扫描重新查找的结论。

### A 级（两轮一致，进入删除队列）

| 文件                                                                                                                     | R1                                                      | R2                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `app/economics/concepts/[slug]/{CircularFlow,GameTheoryMatrix,InflationCalculator}Section.tsx`                           | G K T，2026-06-09 起无引用                              | 无使用；底层图表由模拟器页直接引用，保留                                                       |
| `app/human-history/graph/GraphLoader.tsx`                                                                                | G K T                                                   | 无使用；页面引用 `GraphWrapper`                                                                |
| `components/ui/{feedback/EmptyState,layout/SectionHeader,navigation/ScrollToTop,primitives/SearchInput}.tsx`             | G，只有 barrel 再导出                                   | 无使用；`components/ScrollToTop.tsx` 与 `components/search/SearchInput.tsx` 是另外的文件，保留 |
| `content/human-history/data/simulations-data.ts`                                                                         | G K T                                                   | 无使用；现行目录是 `simulations/catalog.ts`                                                    |
| `lib/animations.ts`、`lib/content.ts`                                                                                    | G K                                                     | 无使用                                                                                         |
| `subjects/cosmology/lib/{constants,home-data}.ts`                                                                        | G K T                                                   | 无使用                                                                                         |
| `subjects/{economics,history,life-science,mathematics,philosophy,physics,psychology}/components/visualizations/index.ts` | G K                                                     | 无导入者，调用方都直接引用叶子文件                                                             |
| `subjects/{philosophy,physics}/components/experiments/index.ts`、`subjects/history/components/simulations/index.ts`      | G K                                                     | 同上                                                                                           |
| `subjects/history/components/HistoryGraph.tsx`                                                                           | G K                                                     | 无使用；调用方引用 `history-graph/HistoryGraph`                                                |
| `subjects/history/components/simulations/{types,useSimulation}.ts`                                                       | G K T                                                   | 无调用者                                                                                       |
| `subjects/history/types.ts`                                                                                              | G K                                                     | 无使用；`types/atlas.ts` 是另外的文件，保留                                                    |
| `subjects/knowledge-graph/components/ClusterToggle.tsx`                                                                  | G K T，2026-07-16 失去引用                              | 无使用                                                                                         |
| `subjects/philosophy/lib/{concepts,cross-references,dialogues,experiments,isms,mdx,schools,types}.ts`                    | G K                                                     | 中转文件，调用方直接引用 `@/lib/*`                                                             |
| `subjects/physics/components/DataCardGrid.tsx`                                                                           | G K T，2026-06-14 失去引用                              | 无使用                                                                                         |
| `subjects/physics/components/ui/{Button,Panel,ScaleBar,Sheet}.tsx`                                                       | G K                                                     | 无使用                                                                                         |
| `subjects/physics/shaders/colorRamps.ts`、`subjects/psychology/lib/schemas.ts`                                           | G K                                                     | 无使用                                                                                         |
| `scripts/{gen-t-content-62,seed-species-stories,webp-textures}.mjs`                                                      | G K T，一次性脚本                                       | 产物已在库中；重跑会覆盖正文、空转或缺输入                                                     |
| `scripts/physics/{audit-lighthouse,lint-content,prep-textures}.mjs`                                                      | G K T                                                   | 路径已失效，运行即错；现行脚本是 `scripts/lighthouse.mjs`                                      |
| `subjects/history/assets/**`                                                                                             | T，与 `content/human-history/assets/**` 逐字节相同      | 无使用，保留 content 一份                                                                      |
| `content/cosmology/textures/**`                                                                                          | T，与 `content/universe-physics/textures/**` 逐字节相同 | 无使用；对外署名在 `public/textures/planets/CREDITS.md`，保留                                  |
| 依赖 `@eslint/js`、`@tailwindcss/typography`、`@vitejs/plugin-react`、`@types/katex`                                     | K，配置与源码均无引用                                   | 无使用；锁文件变化需逐项核对                                                                   |

### 从 A 降为 B（第二轮找到使用可能）

`components/CrossDomainBadge.tsx`、`components/motion/DecodeText.tsx`、`content/human-history/data/scholarly-{details,index}.js`、`scripts/{dedup-sections,reorder-citations}.mjs`。

### A 级：符号、样式与再导出（两轮一致）

R1 为引用图、knip 与分词搜索；R2 由另一个独立子代理逐个符号反证，均为“无使用”。逐条理由见各提交说明。

- 未使用的 import、局部变量、参数：编译器报出 38 处，删除 36 处。保留 `PhilosophyTree` 的 `reduce`（B 级），`atlas-handlers` 只去掉解构。
- 函数与常量：`lib/constants.ts` 的 7 个配色表，`cross-domain-refs`、`cross-references`、`concepts`、`knowledge-base`、`daily-selector`、`plates/draw`、`physics-tier`、`lod`、`coords`、`graph-data`、`life-science/lib` 等处共约 45 个。
- 只被自己的单测引用、连同单测一起删除的 6 个：`formatCitation`、`getSpeciesByEra`、`formatDistance`、`depthToOpacity`、`wrapAngle`、`viewModesForSection`（共 12 条用例）。
- 没有导入者的再导出：`components/ui`、`cross-links`、`graph-engine/renderer`、`cosmology/visualizations`、`history/lib/{dom,icons,router,simulation-links}.js` 等。
- 仅在本文件内使用的导出：去掉 `export` 关键字，运行时行为不变。
- CSS：`.nav-link-item`、`.nav-link-active`、`.list-enter`、`.article-reading-chrome`，以及五个学科全局样式里无人读取的 `--space-*`、`--duration-*`、`--z-*`、`--glow-*`、`--gradient-*` 等。编译后的 CSS 对比：少 71 条声明，没有新增或改变。

### 重扫

| 轮次                  | 结果                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------- |
| 第 1 次（第 9 批后）  | 新露出 43 个导出级候选、4 个图标、2 个多余的 `.gitkeep`，走完两轮核查后在第 10 批处理 |
| 第 2 次（第 13 批后） | 没有新的 A 级；两个工具的交集只剩 6 项，全部是下列 B/C 级                             |

## 已完成的批次

| 批次  | 内容                                                         | 本批检查                                   |
| ----- | ------------------------------------------------------------ | ------------------------------------------ |
| 01–03 | 未使用的局部项、死函数、死再导出                             | 类型、lint、相关单测                       |
| 04    | 死 CSS                                                       | 类型、相关单测                             |
| 05    | 去掉多余的 `export`                                          | 类型、lint、全量单测                       |
| 06    | 4 个开发依赖                                                 | 安装、类型、全量单测；构建随第 07 批       |
| 07    | 43 个源码文件                                                | 类型、lint、全量单测、构建、渲染与体积审计 |
| 08    | 6 个脚本                                                     | 类型、lint、全量单测                       |
| 09    | 重复的贴图与地图资源                                         | 同 07，另加内容检查                        |
| 10    | 重扫露出的导出、图标、占位文件                               | 类型、lint、全量单测                       |
| 11    | 11 个学科共用一个 `LabLinks`                                 | 类型、lint、全量单测                       |
| 12    | 合并 `extractDescription`、`strDate`、`hexToRgba` 等重复函数 | 类型、lint、全量单测                       |
| 13    | `bundle-check.mjs` 移到 `scripts/performance/`，修正过期路径 | 类型、lint、全量单测、构建、渲染与体积审计 |

## B 级：待确认

| 位置                                                                                                      | 为什么怀疑没用                                       | 还缺什么证据                                                     | 建议                        |
| --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------- | --------------------------- |
| `components/CrossDomainBadge.tsx` 及其单测                                                                | 只有单测引用；`DomainSectionList` 改用预先算好的圆点 | 是否还打算接入                                                   | 删                          |
| `components/motion/DecodeText.tsx`                                                                        | 没有页面引用                                         | `docs/设计审计-基线.md` 仍提到它，说要逐步替换                   | 删                          |
| `subjects/mathematics/components/visualizations/{GeometryExplorer.tsx,geometry-model.ts}` 及单测          | 约 1200 行，只有单测引用                             | 2026-11 与 12-23 还在维护，可能准备重新接入                      | 由你决定接回页面还是删      |
| `content/human-history/data/{index,presentation}.js`                                                      | 没有生产引用                                         | `big-data-barrel.test.ts` 按路径守着它                           | 保留，或连同守卫一起删      |
| `content/human-history/data/scholarly-{details,index}.js`                                                 | 生成脚本直接读各批次文件                             | `内容深度规范.md` 让作者经它合并                                 | 改文档后删                  |
| `lib/{arts,engineering,law,literature,religion}-subject-plan.ts`                                          | 约 1750 行，没有代码引用，计划里的文章都已发布       | 新域接入手册把这类文件定为标准产物                               | 保留，或移到 `docs/archive` |
| `lib/daily-facts.ts` 的 `ECONOMICS_FACTS`、`PSYCHOLOGY_FACTS`                                             | 选取结果从未返回，现在只有单测读                     | 是编写过的内容，可能是漏接                                       | 先判断是不是漏接            |
| `lib/design/{motion,motion-tokens}.ts`：`useMotionPreference`、`EASE_PAPER`、`ORCHESTRATED_MAX_MS`        | 没有组件引用                                         | 设计文档列为动效真相源                                           | 保留                        |
| `components/ArticleLayout.tsx` 的 3 个 `*_CLASS` 导出                                                     | 没有外部导入                                         | `reading-chrome.test.ts` 按源码文本断言                          | 保留                        |
| `scripts/{dedup-sections,reorder-citations,cleanup-boilerplate,audit-lost-headings,route-audit}.mjs`      | 没有命令或流水线调用                                 | 仍能手动运行；`cleanup-boilerplate` 被任务清单引用               | 前两个可删，其余保留        |
| `public/library/engraving-{a,b}.webp`（共 0.9 MB）                                                        | 没有任何引用                                         | 2026-12-17 才加入，可能是没做完的样式；公开目录可被 URL 直接访问 | 确认后删                    |
| `content/human-history/assets/**`、`content/universe-physics/textures/**`                                 | 运行时不读                                           | 是唯一留存的原始素材与来源说明                                   | 保留                        |
| 依赖 `@vitest/coverage-v8`                                                                                | 没有脚本使用                                         | 有人可能手动跑 `vitest --coverage`                               | 不用覆盖率就删              |
| `pnpm-lock.yaml` 里的 `apps/portal` 段                                                                    | 仓库已不是 monorepo                                  | 清掉需要重写锁文件，可能带动版本                                 | 下次升级依赖时一并清        |
| `tsconfig.json` 里的 `.next-ab`、`.next-ux-review`                                                        | 旧的本地构建目录                                     | Next 会按构建目录自动写回                                        | 删掉本地目录后再清          |
| `--card-radius` 及 `app/globals.css` 中少量未读的设计变量                                                 | 没有 `var()` 读取                                    | 设计资料里有可粘贴的用法                                         | 保留                        |
| Tailwind 命名空间下的未读变量（`--radius-*`、`--shadow-*`、`--ease-*` 等 55 个）                          | 没有直接读取                                         | 会改变同名工具类的取值                                           | 保留                        |
| `PhilosophyTree.tsx` 的 `reduce`                                                                          | 变量未读                                             | 初始化会订阅系统设置，且像是漏接的减少动效处理                   | 当作 bug 修，不要删         |
| `subjects/history/components/atlas/atlas-handlers.ts` 的 `HandlerDeps.draw`                               | 传入但不读                                           | 去掉会改变上层 effect 的依赖                                     | 保留                        |
| 约 76 个只有一个工具报告的类型导出，以及约 40 个只被单测引用的函数（`beamReactions`、`seatThreshold` 等） | 没有生产导入                                         | 是公开类型的一部分，或是近期实验室模型的可测接口                 | 保留                        |
| `gen-econ-index` 与 `gen-psych-index` 的重复函数、各学科相同的 `error.tsx` / `fonts.ts` / `globals.css`   | 内容相同                                             | 框架要求每个路由各有一份，或刻意并列                             | 保留                        |
| `PROGRESS.md`、`docs/archive/`、`docs/知识库UI风格优化/`                                                  | 历史记录                                             | 文档索引明确收录                                                 | 保留                        |

## C 级：不动

`reference/`（`CLAUDE.md` 明令禁止删除）；路由与框架约定文件；`lib/search/search.worker.ts`（esbuild 入口）；`scripts/e2e/fixtures/`、`e2e/fixtures/`（按字符串启动）；`*.d.ts` 配对声明；`generated/`、`lib/wiki-link-index.ts` 等生成产物；测试基础设施（`scripts/valid-routes.ts`、`scripts/analysis/module-graph.ts`、`lib/production-origin.ts`、`physics-runtime-budget.ts`、`subjects/physics/lib/content-schema.ts`）；许可证、`CREDITS.md`、图像权利元数据；`subject-home-*` 图片与 `ls-ref-*`、`specimen-plate__*`、`--pigment-*` 样式（名字由模板字符串拼出）。

未被 git 跟踪、只列出不删：`.env`、`.agent-tmp/`、`.cache/`、`.next*/`、`.pnpm-store/`、`.remember/`、`.turbo/`、`.vercel/`、`apps/`（旧 monorepo 残留的 `node_modules`，305 MB）、`generated/`、`playwright-report/`、`test-results/`、`tmp/`、`visual-baseline/`、`reference/archived-practice/`、`tsconfig.tsbuildinfo`。

## 发现但没有修

- 哲学谱系图（`PhilosophyTree.tsx`）读取了“减少动效”设置却没有使用，详情面板的位移动画不受它约束。
- 专注阅读模式原本会调暗页面外框，但没有任何元素带对应的类名，这个效果早已失效。
- 每日知识为经济学和心理学各选了一条“事实”，但从未返回给页面。
- `/economics/concepts/gdp` 每次加载都有 React 水合错误（#418），线上起点版本相同。
- 夜间端到端在起点提交上就有 11 个失败或不稳定用例（见基线）。
