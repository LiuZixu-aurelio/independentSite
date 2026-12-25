# 当前开发状态（CURRENT_STATE）

> **高频更新。** 每次任务开始读它恢复上下文，任务结束更新它。
> 只反映「最新真实状态」，不保留历史（历史决策去 `DECISIONS.md`）。

**最后更新**：2026-12-25

---

## 1. 现在在做什么（一句话）

站点已清理无图产品（保留 4 个有实拍图与规格的核心 SKU），去除 UI 文案与产品封面图中的中文内容，并完成 `pnpm typecheck` 与 `pnpm build` 校验。下一步补充真实邮箱地址与 SEO/分析埋点。

---

## 2. 已完成 ✅

- 商业定位、文档改造、ADR-003~007（技术栈 / B2B 询盘 / ru 默认 / ru-en-kk 三语 / OEM 核心不显示零售价）。
- 三语基础设施：`src/i18n/routing.ts`、`middleware.ts`、`next-intl` 插件。
- 三语文案 `messages/{ru,en,kk}.json`（各 203 行，结构一致）。
- 内容数据：`products.ts`（13 SKU + `localizedName` 助手）、`brands.ts`（9 品牌含水卫士）、`site.ts`。
- 组件：`Header` / `Footer` / `LanguageSwitcher` / `ui` / `QuoteForm`（客户端，含 honeypot 防垃圾）。
- **页面（全部已建，`src/app/[locale]/`）**：`layout`（html/NextIntlClientProvider/Header/Footer + `generateStaticParams` + 多语言 metadata）、首页、`about`、`products`、`products/[slug]`、`oem`、`certifications`、`contact`、`quote`。
- **询盘 Server Action**：`src/features/inquiry/actions.ts`（必填校验 + honeypot + 可选 Telegram 通知，无新依赖）。
- 校验：`pnpm typecheck` ✅、`pnpm build` ✅（ru/en/kk 全量预渲染）。
- 品牌升级（**NORVERA**）：
  - 新增 `agent-docs/BRAND.md` 完整品牌设计手册（命名、定位、三语标语、视觉规范、B2B 语调）。
  - 官网同步升级：品牌主色更新为 `#0D6E6E`（Clean Deep Teal），新增 `src/app/icon.svg` Favicon 与 `BrandMark` 几何徽标（Header/Footer 复用），三语文案已切换为 `NORVERA` 品牌体系。
- 视觉与产品规格接入：
  - `public/images/` 已导入压缩后的 4 款核心产品图库（`concentrated-soap-gel`、`perfume-detergent`、`hand-wash`、`multi-purpose-cleaner`）、厂区正门与航拍图（`factory/`）及荣誉证书墙（`certifications/honors.jpg`），并已清理产品封面图中的中文促销标题。
  - `products.ts` 仅保留上述 4 个有真实图与完整规格的核心产品（覆盖洗衣/家居/个护三大类），移除 9 个无图占位 SKU。
  - `brands.ts` 与 `messages/{ru,en,kk}.json` 已去除全部中文品牌名与中文字符，实现纯俄/英/哈 UI。
  - `ProductGallery` 组件已上线，产品列表页与详情页已展示封面图、图库切换、包装规格、保质期、产地、MOQ 与核心卖点，并修复产品页原生 `<a>` 标签丢失多语言路由的 bug。
  - 首页 Hero 与「关于工厂」「认证与资质」页面已接入厂区实景图与荣誉证书图；`site.ts` 默认仅展示邮箱渠道。

---

## 3. 进行中 🚧

| 任务 | 进度 | 卡点 / 备注 |
|---|---|---|
| SEO / 分析 | 90% | 代码层（sitemap/robots/JSON-LD/OG/hreflang/CF+Yandex+GA4）已就绪，待在后台填入统计 ID |
| 真实素材/文案 | 80% | 已保留 4 个有图核心产品并去除 UI 中文；俄/哈语需母语审校 |

---

## 4. 下一步 ⏭️

- [ ] SEO：`sitemap.xml`、`robots`、Organization/Product/BreadcrumbList 结构化数据、页面级 `generateMetadata`（含 hreflang）
- [ ] 分析：Yandex Metrica + GA4，询盘提交成功事件埋点
- **品牌与体验专业度升级**：
  - 接入真实工厂实拍视频（`public/videos/factory/{workshop-01,workshop-02,logistics-01}.mp4`）至首页与关于工厂页，静音自动循环展示真实产线与装卸现场。
  - AI 生成并接入 2 张 Apple 极简风格工业视觉图（`public/images/oem/oem-showcase.jpg` 空白定制包装矩阵、`public/images/factory/lab-rd.jpg` 研发实验室），补齐 OEM 页与关于工厂页视觉空白。
  - 新增 `Reveal.tsx` 滚动渐入动效、首页极光背景与 `.glass` 工厂悬浮条、首页 4 款核心产品图文精选区、品牌墙无缝横向 Marquee 滚动条、全站右下角 `FloatingContact`（WhatsApp + 询盘快捷条）及产品详情页相关产品推荐。
  - 补充 `public/robots.txt` 与 `layout.tsx` 的 `Organization` JSON-LD 结构化数据；所有图片/视频均走 `assetPath()` 兼容 GitHub Pages 子路径。
- **ALVA 品牌与新版素材全面落地（2026-12-25）**：
  - 依据 `material/alva_agent.md` 全面切换品牌为 **ALVA**（自有天津工厂 + 直连中国优质源头工厂网络、跨品类集采与混柜发运、严苛实验室品控），同步更新三语文案、JSON-LD、表单邮件标题及 Worker `/admin` 后台。
  - 导入 44 张新版高清 `.webp` 素材：5 款产品（新增 `household-spray-cleaner`）支持**按语言切换俄语/英语专属产品图库**（`localizedImages`）；8 张真实厂区/灌装线/反应釜/实验室/仓储发运图替换首页与关于页；6 张独立高清荣誉证书替换认证页长拼图。
- **Cloudflare Workers 询盘管理后台 + 免费 SEO / 访问统计**：
  - 新增 `worker/index.ts` 与 `worker/schema.sql`（免费 Cloudflare D1 存储），支持 `POST /api/inquiry` 与密码保护的 `/admin` 询盘管理页（查看/状态切换/删除/导出 CSV）；`QuoteForm.tsx` 优先调用 `/api/inquiry` 并保留纯静态 FormSubmit 自动回退。
  - 新增 `src/components/Analytics.tsx`（按需支持 Cloudflare Web Analytics / Yandex Metrica / GA4 及询盘提交转化事件埋点）。
  - 补齐 `public/sitemap.xml`、`public/robots.txt`、全局 OpenGraph/hreflang、以及产品详情页独立 `generateMetadata` 与 `Product`/`BreadcrumbList` JSON-LD。
- **GitHub Pages 静态导出就绪**：
  - `next.config.ts` 已配置 `output: 'export'`、`trailingSlash: true`、`images.unoptimized: true` 与 `NEXT_PUBLIC_BASE_PATH` 子路径支持。
  - `src/app/page.tsx` 已实现根路径向 `/ru/` 静态跳转；`QuoteForm.tsx` 已改为纯前端 FormSubmit 直发 `liuzixuitalia@163.com`（兼容静态托管）。
  - `package.json` 已添加 `pnpm export:pages` 脚本（清空重建 `docs/` + 生成 `docs/.nojekyll`），原开发文档已全部迁至 `agent-docs/`，待本机终端执行打包并 `git push`。
- 询盘通知接真实通道：已接入 FormSubmit 纯前端直发（主收件箱 `liuzixuitalia@163.com`，抄送 `yejiamarcus@gmail.com`）与 Resend 邮件通道；`site.ts` 已更新双邮箱与 WhatsApp（`+86 137 1652 6272`）。
- 品牌 Logo：`public/images/brand/norvera-logo.jpg` 已生成并归档。
- [ ] 产品详情补充规格/包装/MOQ 文案与真实产品图（当前为占位）
- [ ] 博客/法务页（隐私/条款/Cookie；顾俄 152-ФЗ 与 GDPR）
- [ ] 待业务确认：代工品牌授权、EAC/资质、品牌名/域名、先 KZ 还是 RU、报价口径（EXW/FOB）

---

## 5. 已知问题 / 坑 🐛

- **`pnpm lint` 失效**：Next 16 移除了 `next lint`，当前脚本会报错；需改用 ESLint 9 扁平配置（`eslint.config.mjs`）并更新 `package.json` 脚本。
- **产品主图缺失**：`material` 表主图列为空，需补真实产品/包装/车间图，图片是 B2B 立信关键。
- **产品详情为占位**：规格/包装/MOQ 目前展示占位「—」，待补真实数据。
- **报价口径**：国内零售/团购价不对外；需确认 EXW 还是 FOB、是否公开参考 MOQ。
- **代工品牌授权**：品牌 logo/名称展示需授权（含水卫士），未授权前用文字/占位。
- **部署可达性**：俄/中亚对 Vercel/Cloudflare 访问稳定性需实测，必要时改 VPS。
- **资质**：EAC/SGR/ISO 证书未确认，认证相关文案须等资质核实后再写死。
- **俄/哈语文案**：需母语审校，机翻不可直接上线。
- **数据合规**：询盘数据存储需考虑俄 152-ФЗ / GDPR。

---

## 6. 快速启动（本地）

```bash
pnpm install
pnpm dev      # http://localhost:3000 → 自动跳转 /ru
pnpm build
pnpm typecheck
```

---

## 7. 环境 / 分支说明

- 当前分支：main
- 环境变量：`NEXT_PUBLIC_CONTACT_EMAIL / TELEGRAM / WHATSAPP / WECHAT`；询盘通知 `TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID`（未配置时询盘仅写服务端日志）
- 部署状态：未部署
