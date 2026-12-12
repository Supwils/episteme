# 部署速查

> 本文只讲**怎么操作、出问题怎么查**。机制与设计理由见 `CI-CD与渲染策略.md`，事故复盘见 `复盘-从一次Vercel部署翻车到CICD最优解.md`。

## 生产发布入口

生产发布由 GitHub Actions 的 `.github/workflows/ci.yml` 执行。向 `main` 推送包含 `docs/**` 以外文件的改动，或在 Actions 对 `main` 手动运行 CI，都会在门禁通过后发布。面向 `main` 的 PR 和在其他分支手动发起的 CI 只运行质量与构建检查。

代理执行 commit、merge、push 或手动触发生产发布均需用户授权。

## 本地验证

代理先核对[本地验证授权](../CLAUDE.md#本地验证授权优先于下文所有接手与交付清单)。本节的完整验证和 Husky 的推送前钩子都包含重型检查。

首次接手用 `pnpm bootstrap` 安装锁定依赖并生成索引。工作区已有未提交改动时运行 `pnpm ci:local`。它比较 `gen-all` 前后所有受 Git 跟踪及未忽略的新文件，检查路径、文件字节、可执行位和符号链接目标。检测到变化时会列出路径，生成结果留在工作树，核对后可以重跑。

准备推送 `main` 时，在已提交的工作区运行 `pnpm predeploy`，生成前后都须干净。两个入口随后都运行 `pnpm prepush`、生产构建及 `scripts/verify-production-build.sh`。构建钩子会再次检查这次生成的索引，发现变化就停在 Next 编译前。若本地开发服务正在运行，可用 `NEXT_DIST_DIR=.next-prod` 指定独立的生产构建目录。

## CI 各阶段

| 阶段    | 执行内容                                                                                                                                |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Quality | 锁定安装、生成索引并检查工作区、`pnpm prepush`                                                                                          |
| Build   | 生产构建、渲染契约、OG 资产、函数追踪体积、包体预算、Lighthouse、桌面及移动视口浏览器冒烟                                               |
| Deploy  | 拉取 Vercel 生产配置并重新构建，在该产物上重跑构建验收，然后用 `vercel-output-audit.mjs` 检查实际要上传的文件，最后上传同一份预构建归档 |

Quality 与 Build 并行，Deploy 依赖二者通过。夜间工作流在生产构建上运行 Chromium 桌面和移动视口的功能用例。浏览器发布冒烟由 Build 覆盖，WebKit 和物理运行时分别用 `pnpm test:e2e:webkit`、`pnpm test:e2e:physics` 验证。

缺少锁定版本的 WebKit 时，运行 `pnpm exec playwright install webkit`。使用独立浏览器缓存时，安装和验收共用 `PLAYWRIGHT_BROWSERS_PATH`。

## 配置要点

- **Vercel 项目**：Framework Next.js，Root Directory 为仓库根目录，Build `pnpm build`，Install `pnpm install`（写在 `vercel.json`）。
- **凭证**：仓库 secret `VERCEL_TOKEN`。`VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` 写在 workflow env 里——它们是资源标识，不是凭证。
- **生产域名**。默认用 `PRODUCTION_SITE_URL`。启用自定义域名时，在 Vercel Production 设置 `NEXT_PUBLIC_SITE_URL`，并在 GitHub 仓库变量 `EPISTEME_PRODUCTION_CANONICAL_ORIGIN` 独立登记同一个 HTTPS 域名。Deploy 冒烟会以 GitHub 端的域名校验规范地址、robots 和站点地图。
- **排除项**：`.vercelignore` 排除 `reference/`、`docs/`、`e2e/`。

## 常见故障与定位

| 症状                                        | 原因与处理                                                                                                     |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Quality 挂在"Generated indexes are current" | 运行 `pnpm gen-all`，核对 Git 报告的索引与内容改动后归入同一提交。根目录 `generated/` 由构建再生。             |
| Vercel 报文件数超限 / 符号链接被拒          | 只能走 `--prebuilt --archive=tgz`。**不要**打开原生 git 集成，也不要给高基数 `[slug]` 路由返回全部 slug。      |
| `bundle-check` 超预算                       | 先看是哪条线（共享首载 / 路由 CSS / 单块 / 搜索索引），提额需在 `任务清单.md` 决策记录里写依据。               |
| Lighthouse TBT 偶发超标                     | `/knowledge-graph` 在 CI runner 上方差可达 3 倍，脚本已有确认采样机制；已决策接受偶发重跑（决策记录第 2 条）。 |
| 本地 `pnpm build` webpack 报错              | 历史坑：删掉 `node_modules` 重装（见复盘文档）。生产构建用 Turbopack，不走 webpack。                           |
| Lighthouse 指标看起来不对                   | 必须指向本项目独占端口。`pnpm start` 在 3000；若被占用，换端口并设 `LH_BASE`。                                 |
